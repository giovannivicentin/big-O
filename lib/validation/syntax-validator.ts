import type { Language } from "../types";

export interface ValidationError {
  message: string;
  startLineNumber: number;
  startColumn: number;
  endLineNumber: number;
  endColumn: number;
  severity: number; // 8 = Error, 4 = Warning
}

export class SyntaxValidator {
  static validate(code: string, language: Language): ValidationError[] {
    switch (language) {
      case "javascript":
        return [];
      case "python":
        return this.validatePython(code);
      case "java":
        return this.validateJava(code);
      default:
        return [];
    }
  }

  private static validatePython(code: string): ValidationError[] {
    const errors: ValidationError[] = [];
    const lines = code.split("\n");

    const bracketErrors = this.checkUnmatchedBrackets(code, lines);
    errors.push(...bracketErrors);

    const stringErrors = this.checkUnclosedStrings(code, lines, ["'", '"']);
    errors.push(...stringErrors);

    const indentErrors = this.checkPythonIndentation(lines);
    errors.push(...indentErrors);

    const colonErrors = this.checkPythonColons(lines);
    errors.push(...colonErrors);

    return errors;
  }

  private static validateJava(code: string): ValidationError[] {
    const errors: ValidationError[] = [];
    const lines = code.split("\n");

    const bracketErrors = this.checkUnmatchedBrackets(code, lines);
    errors.push(...bracketErrors);

    const stringErrors = this.checkUnclosedStrings(code, lines, ['"']);
    errors.push(...stringErrors);

    const semicolonErrors = this.checkJavaSemicolons(lines);
    errors.push(...semicolonErrors);

    return errors;
  }

  private static checkUnmatchedBrackets(
    code: string,
    lines: string[]
  ): ValidationError[] {
    const errors: ValidationError[] = [];
    const stack: Array<{ char: string; line: number; col: number }> = [];
    const pairs: Record<string, string> = { "(": ")", "[": "]", "{": "}" };
    const closingToOpening: Record<string, string> = {
      ")": "(",
      "]": "[",
      "}": "{",
    };

    const cleaned = this.removeStringsAndComments(code);
    const cleanedLines = cleaned.split("\n");

    for (let lineNum = 0; lineNum < cleanedLines.length; lineNum++) {
      const line = cleanedLines[lineNum];

      for (let col = 0; col < line.length; col++) {
        const char = line[col];

        if (char in pairs) {
          stack.push({ char, line: lineNum, col });
        } else if (char in closingToOpening) {
          if (stack.length === 0) {
            errors.push({
              message: `Unexpected closing '${char}'`,
              startLineNumber: lineNum + 1,
              startColumn: col + 1,
              endLineNumber: lineNum + 1,
              endColumn: col + 2,
              severity: 8,
            });
          } else {
            const top = stack.pop()!;
            if (pairs[top.char] !== char) {
              errors.push({
                message: `Mismatched brackets: expected '${
                  pairs[top.char]
                }' but found '${char}'`,
                startLineNumber: lineNum + 1,
                startColumn: col + 1,
                endLineNumber: lineNum + 1,
                endColumn: col + 2,
                severity: 8,
              });
            }
          }
        }
      }
    }

    for (const item of stack) {
      errors.push({
        message: `Unclosed '${item.char}' - expected '${pairs[item.char]}'`,
        startLineNumber: item.line + 1,
        startColumn: item.col + 1,
        endLineNumber: item.line + 1,
        endColumn: item.col + 2,
        severity: 8,
      });
    }

    return errors;
  }

  private static checkUnclosedStrings(
    code: string,
    lines: string[],
    quotes: string[]
  ): ValidationError[] {
    const errors: ValidationError[] = [];

    for (let lineNum = 0; lineNum < lines.length; lineNum++) {
      const line = lines[lineNum];
      let inString = false;
      let stringChar = "";
      let stringStart = 0;
      let escaped = false;

      for (let col = 0; col < line.length; col++) {
        const char = line[col];

        if (escaped) {
          escaped = false;
          continue;
        }

        if (char === "\\") {
          escaped = true;
          continue;
        }

        if (!inString && quotes.includes(char)) {
          inString = true;
          stringChar = char;
          stringStart = col;
        } else if (inString && char === stringChar) {
          inString = false;
          stringChar = "";
        }
      }

      // Check if string is still open at end of line
      if (inString) {
        errors.push({
          message: `Unclosed string starting with ${stringChar}`,
          startLineNumber: lineNum + 1,
          startColumn: stringStart + 1,
          endLineNumber: lineNum + 1,
          endColumn: line.length + 1,
          severity: 8,
        });
      }
    }

    return errors;
  }

  private static checkPythonIndentation(lines: string[]): ValidationError[] {
    const errors: ValidationError[] = [];
    let expectedIndent = 0;
    const indentStack: number[] = [0];

    for (let lineNum = 0; lineNum < lines.length; lineNum++) {
      const line = lines[lineNum];
      const trimmed = line.trim();

      // Skip empty lines and comments
      if (trimmed === "" || trimmed.startsWith("#")) {
        continue;
      }

      // Calculate current indentation
      const match = line.match(/^(\s*)/);
      const currentIndent = match ? match[1].length : 0;

      // Check if line ends with colon (increases indent)
      if (trimmed.endsWith(":")) {
        indentStack.push(currentIndent);
        expectedIndent = currentIndent + 4; // Expect 4 spaces indent
        continue;
      }

      // Check for dedent
      if (currentIndent < indentStack[indentStack.length - 1]) {
        // Pop until we find matching indent
        while (
          indentStack.length > 1 &&
          currentIndent < indentStack[indentStack.length - 1]
        ) {
          indentStack.pop();
        }

        // Check if dedent aligns with a previous level
        if (
          indentStack.length > 0 &&
          currentIndent !== indentStack[indentStack.length - 1]
        ) {
          errors.push({
            message:
              "Indentation error: unindent does not match any outer indentation level",
            startLineNumber: lineNum + 1,
            startColumn: 1,
            endLineNumber: lineNum + 1,
            endColumn: currentIndent + 1,
            severity: 8,
          });
        }
      }
    }

    return errors;
  }

  private static checkPythonColons(lines: string[]): ValidationError[] {
    const errors: ValidationError[] = [];
    const keywords = [
      "if",
      "elif",
      "else",
      "for",
      "while",
      "def",
      "class",
      "try",
      "except",
      "finally",
      "with",
    ];

    for (let lineNum = 0; lineNum < lines.length; lineNum++) {
      const line = lines[lineNum];
      const trimmed = line.trim();

      if (trimmed === "" || trimmed.startsWith("#")) {
        continue;
      }

      for (const keyword of keywords) {
        const pattern = new RegExp(`^${keyword}\\b`);
        if (pattern.test(trimmed)) {
          if (keyword === "else" && trimmed !== "else:") {
            if (!trimmed.endsWith(":")) {
              errors.push({
                message: `Missing ':' after '${keyword}' statement`,
                startLineNumber: lineNum + 1,
                startColumn: line.length,
                endLineNumber: lineNum + 1,
                endColumn: line.length + 1,
                severity: 8,
              });
            }
          } else if (keyword !== "else" && !trimmed.endsWith(":")) {
            errors.push({
              message: `Missing ':' after '${keyword}' statement`,
              startLineNumber: lineNum + 1,
              startColumn: line.length,
              endLineNumber: lineNum + 1,
              endColumn: line.length + 1,
              severity: 8,
            });
          }
          break;
        }
      }
    }

    return errors;
  }

  private static checkJavaSemicolons(lines: string[]): ValidationError[] {
    const errors: ValidationError[] = [];

    for (let lineNum = 0; lineNum < lines.length; lineNum++) {
      const line = lines[lineNum];
      const trimmed = line.trim();

      if (
        trimmed === "" ||
        trimmed.startsWith("//") ||
        trimmed.startsWith("/*") ||
        trimmed.startsWith("*") ||
        trimmed.startsWith("@") ||
        trimmed.endsWith("{") ||
        trimmed.endsWith("}") ||
        trimmed === "}" ||
        trimmed.startsWith("import ") ||
        trimmed.startsWith("package ")
      ) {
        continue;
      }

      const needsSemicolon =
        /^(int|long|double|float|boolean|char|byte|short|String|var|final|public|private|protected|static|void|return|throw|break|continue)/.test(
          trimmed
        ) ||
        /=\s*[^{]+$/.test(trimmed) ||
        /\)$/.test(trimmed);

      if (needsSemicolon && !trimmed.endsWith(";")) {
        errors.push({
          message: "Missing semicolon ';'",
          startLineNumber: lineNum + 1,
          startColumn: line.length,
          endLineNumber: lineNum + 1,
          endColumn: line.length + 1,
          severity: 8,
        });
      }
    }

    return errors;
  }

  private static removeStringsAndComments(code: string): string {
    let result = code.replace(/\/\/.*$/gm, "");
    result = result.replace(/\/\*[\s\S]*?\*\//g, "");
    result = result.replace(/"(?:[^"\\]|\\.)*"/g, "");
    result = result.replace(/'(?:[^'\\]|\\.)*'/g, "");
    result = result.replace(/#.*$/gm, "");
    return result;
  }
}
