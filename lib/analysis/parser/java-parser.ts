import type { ASTNode, Token } from "../../types";
import { ASTNodeType, TokenType } from "../../types";
import { KEYWORDS } from "../../constants";

export class JavaParser {
  parse(code: string): ASTNode {
    const tokens = this.tokenize(this.stripCommentsAndStrings(code));
    return this.buildAST(tokens);
  }

  private stripCommentsAndStrings(code: string): string {
    // Remove block comments
    let result = code.replace(/\/\*[\s\S]*?\*\//g, " ");
    // Remove line comments
    result = result.replace(/(^|\s)\/\/.*$/gm, " ");
    // Remove string literals
    result = result.replace(/(["'])(?:(?!\1)[^\\]|\\.)*\1/g, " ");
    return result;
  }

  private tokenize(code: string): Token[] {
    const tokens: Token[] = [];
    const lines = code.split("\n");

    for (let lineNum = 0; lineNum < lines.length; lineNum++) {
      const line = lines[lineNum];
      let column = 0;

      const words = line
        .split(/(\s+|[{}();,=+\-*/<>!.:])/)
        .filter((w) => w.trim());

      for (const word of words) {
        if (KEYWORDS.java.includes(word)) {
          tokens.push({
            type: TokenType.KEYWORD,
            value: word,
            line: lineNum,
            column,
          });
        } else if (/^[a-zA-Z_]\w*$/.test(word)) {
          tokens.push({
            type: TokenType.IDENTIFIER,
            value: word,
            line: lineNum,
            column,
          });
        } else if (/^[0-9]+$/.test(word)) {
          tokens.push({
            type: TokenType.LITERAL,
            value: word,
            line: lineNum,
            column,
          });
        } else if (/^[{}();,]$/.test(word)) {
          tokens.push({
            type: TokenType.PUNCTUATION,
            value: word,
            line: lineNum,
            column,
          });
        } else if (/^[=+\-*/<>!]+$/.test(word)) {
          tokens.push({
            type: TokenType.OPERATOR,
            value: word,
            line: lineNum,
            column,
          });
        }
        column += word.length;
      }
    }

    return tokens;
  }

  private buildAST(tokens: Token[]): ASTNode {
    const root: ASTNode = {
      type: ASTNodeType.PROGRAM,
      children: [],
    };

    let i = 0;
    while (i < tokens.length) {
      const token = tokens[i];

      if (
        (token.value === "public" ||
          token.value === "private" ||
          token.value === "protected") &&
        i + 2 < tokens.length
      ) {
        const funcNode = this.parseFunctionDeclaration(tokens, i);
        root.children.push(funcNode.node);
        i = funcNode.nextIndex;
      } else if (token.value === "for" || token.value === "while") {
        const loopNode = this.parseLoop(tokens, i);
        root.children.push(loopNode.node);
        i = loopNode.nextIndex;
      } else {
        i++;
      }
    }

    return root;
  }

  private parseFunctionDeclaration(
    tokens: Token[],
    startIndex: number
  ): { node: ASTNode; nextIndex: number } {
    let nameIndex = startIndex + 1;
    while (
      nameIndex < tokens.length &&
      tokens[nameIndex].type !== TokenType.PUNCTUATION
    ) {
      nameIndex++;
    }
    const funcName = tokens[nameIndex - 1]?.value || "anonymous";

    return {
      node: {
        type: ASTNodeType.FUNCTION,
        value: funcName,
        children: [],
        metadata: { name: funcName },
      },
      nextIndex: nameIndex,
    };
  }

  private parseLoop(
    tokens: Token[],
    startIndex: number
  ): { node: ASTNode; nextIndex: number } {
    const loopType = tokens[startIndex].value;
    return {
      node: {
        type: ASTNodeType.LOOP,
        value: loopType,
        children: [],
        metadata: { loopType },
      },
      nextIndex: startIndex + 1,
    };
  }
}
