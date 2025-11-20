import type {
  Language,
  BoundsAnalysis,
  LoopInfo,
  RecursionInfo,
} from "../../types";
import { stripCommentsAndStrings } from "../../utils";

export class BoundsAnalyzer {
  analyze(code: string, language: Language): BoundsAnalysis {
    const loops = this.detectLoops(code, language);
    const recursion = this.detectRecursion(code, language);

    return {
      loops,
      recursion,
      maxLoopDepth: Math.max(...loops.map((l) => l.depth), 0),
    };
  }

  private detectLoops(code: string, language: Language): LoopInfo[] {
    const codeWithoutComments = stripCommentsAndStrings(code, language);
    const loops: LoopInfo[] = [];
    const lines = codeWithoutComments.split("\n");
    const stack: number[] = [];
    let currentDepth = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim().toLowerCase();

      const hasLoop =
        /\bfor\s*\(/.test(line) ||
        /\bwhile\s*\(/.test(line) ||
        (language === "python" &&
          (/\bfor\s+[^:]+?\s+in\s+/.test(line) || /\bwhile\s+/.test(line))) ||
        (language === "javascript" &&
          (/\bfor\s+\(/.test(line) || /\bdo\s*\{/.test(line))) ||
        (language === "java" &&
          (/\bfor\s*\(/.test(line) || /\bdo\s*\{/.test(line)));

      if (hasLoop) {
        currentDepth++;
        stack.push(i);

        loops.push({
          depth: currentDepth,
          isNested: currentDepth > 1,
        });
      }

      const openBraces = (line.match(/{/g) || []).length;
      const closeBraces = (line.match(/}/g) || []).length;

      if (closeBraces > openBraces && stack.length > 0) {
        currentDepth = Math.max(0, currentDepth - (closeBraces - openBraces));
      }
    }

    return loops;
  }

  private detectRecursion(code: string, language: Language): RecursionInfo {
    // Strip comments and strings before analysis to avoid false positives
    const codeWithoutComments = stripCommentsAndStrings(code, language);

    const functionNames = this.extractFunctionNames(
      codeWithoutComments,
      language
    );
    let maxCallCount = 0;
    let hasDivision = false;

    const functionBodies: Array<{
      name: string;
      startLine: number;
      endLine: number;
      definitionLine: number;
    }> = [];
    const lines = codeWithoutComments.split("\n");

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      for (const funcName of functionNames) {
        const defPatterns = [
          new RegExp(`\\bfunction\\s+${funcName}\\s*\\(`, "i"),
          new RegExp(`\\bconst\\s+${funcName}\\s*=\\s*\\(`, "i"),
          new RegExp(`\\bdef\\s+${funcName}\\s*\\(`, "i"),
          new RegExp(`\\b\\w+\\s+${funcName}\\s*\\(`, "i"),
        ];
        if (defPatterns.some((pattern) => pattern.test(line))) {
          const bodyBounds = this.findFunctionBody(
            codeWithoutComments,
            i,
            language
          );
          if (bodyBounds) {
            functionBodies.push({
              name: funcName,
              startLine: bodyBounds.start,
              endLine: bodyBounds.end,
              definitionLine: i,
            });
          }
          break;
        }
      }
    }

    const codeLines = codeWithoutComments.split("\n");
    for (const funcBody of functionBodies) {
      const escapedName = funcBody.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`\\b${escapedName}\\s*\\(`, "g");
      let callCount = 0;

      let match;
      regex.lastIndex = 0;
      const allMatches: Array<{ lineNumber: number; index: number }> = [];

      while ((match = regex.exec(codeWithoutComments)) !== null) {
        const beforeMatch = codeWithoutComments.substring(0, match.index);
        const lineNumber = Math.max(0, beforeMatch.split("\n").length - 1);
        allMatches.push({ lineNumber, index: match.index });
      }

      if (
        funcBody.startLine <= funcBody.endLine &&
        funcBody.startLine >= 0 &&
        funcBody.endLine < codeLines.length
      ) {
        for (const matchInfo of allMatches) {
          if (
            matchInfo.lineNumber >= funcBody.startLine &&
            matchInfo.lineNumber <= funcBody.endLine &&
            matchInfo.lineNumber !== funcBody.definitionLine
          ) {
            callCount++;
          }
        }
      } else {
        for (const matchInfo of allMatches) {
          if (matchInfo.lineNumber > funcBody.definitionLine) {
            callCount++;
          }
        }
      }

      maxCallCount = Math.max(maxCallCount, callCount);

      console.log(
        `[Bounds] Function ${funcBody.name}: definition=${funcBody.definitionLine}, start=${funcBody.startLine}, end=${funcBody.endLine}, calls=${callCount}`
      );
    }

    const codeLower = codeWithoutComments.toLowerCase();
    hasDivision =
      /\/(?![\/\*])/.test(codeWithoutComments) ||
      /\/\//.test(codeWithoutComments) ||
      codeLower.includes("mid") ||
      codeLower.includes("partition") ||
      codeLower.includes("math.floor") ||
      codeLower.includes("math.ceil");

    console.log(`[Bounds] Has division: ${hasDivision}`);

    let type: RecursionInfo["type"] = "none";
    if (maxCallCount > 0) {
      if (maxCallCount >= 2 && hasDivision) {
        type = "divide-conquer";
      } else if (maxCallCount >= 2) {
        type = "exponential";
      } else if (hasDivision || this.detectBinarySearch(codeWithoutComments)) {
        type = "logarithmic";
      } else {
        type = "linear";
      }
    }

    console.log(`[Bounds] Recursion type: ${type}, callCount: ${maxCallCount}`);

    return {
      type,
      callCount: maxCallCount,
      hasDivision,
    };
  }

  private extractFunctionNames(code: string, language: Language): string[] {
    const names: string[] = [];

    const jsPattern = /function\s+(\w+)/g;
    const arrowPattern = /const\s+(\w+)\s*=\s*\(/g;
    const javaPattern =
      /(?:public|private|protected)?\s*(?:static)?\s*\w+\s+(\w+)\s*\(/g;
    const pyPattern = /def\s+(\w+)/g;

    let match;
    while ((match = jsPattern.exec(code)) !== null) names.push(match[1]);
    while ((match = arrowPattern.exec(code)) !== null) names.push(match[1]);
    while ((match = javaPattern.exec(code)) !== null) names.push(match[1]);
    while ((match = pyPattern.exec(code)) !== null) names.push(match[1]);

    return names;
  }

  private detectBinarySearch(code: string): boolean {
    const codeLower = code.toLowerCase();

    // check if this is actually a sorting algorithm (not just containing "sort" in variable names)
    if (this.isSortingAlgorithm(codeLower)) {
      return false;
    }
    return (
      ((codeLower.includes("left") &&
        codeLower.includes("right") &&
        codeLower.includes("mid")) ||
        (codeLower.includes("low") &&
          codeLower.includes("high") &&
          codeLower.includes("mid"))) &&
      (codeLower.includes("while") || codeLower.includes("if"))
    );
  }

  private isSortingAlgorithm(codeLower: string): boolean {
    const sortFunctionPatterns = [
      /def\s+\w*sort\w*\s*\(/,
      /def\s+\w*merge\w*\s*\(/,
      /function\s+\w*sort\w*\s*\(/,
      /function\s+\w*merge\w*\s*\(/,
      /const\s+\w*sort\w*\s*=/,
      /const\s+\w*merge\w*\s*=/,
      /\w+\s+\w*sort\w*\s*\([^)]*\)\s*\{/,
      /\w+\s+\w*merge\w*\s*\([^)]*\)\s*\{/,
    ];

    for (const pattern of sortFunctionPatterns) {
      if (pattern.test(codeLower)) {
        return true;
      }
    }

    const hasSortingOperations =
      (codeLower.includes("swap") || codeLower.includes("partition")) &&
      (codeLower.includes("pivot") || /\[\w+\]\s*=\s*\[\w+\]/.test(codeLower));

    return hasSortingOperations;
  }

  private findFunctionBody(
    code: string,
    definitionLine: number,
    language: Language
  ): { start: number; end: number } | null {
    const lines = code.split("\n");
    if (definitionLine >= lines.length) return null;

    const defLine = lines[definitionLine];

    if (language === "python") {
      const defIndent = defLine.match(/^(\s*)/)?.[1].length ?? 0;
      let startLine = definitionLine + 1;

      while (startLine < lines.length && lines[startLine].trim() === "") {
        startLine++;
      }

      if (startLine >= lines.length) {
        return { start: definitionLine, end: definitionLine };
      }

      let endLine = startLine;

      for (let i = startLine; i < lines.length; i++) {
        const line = lines[i];
        const indent = line.match(/^(\s*)/)?.[1].length ?? 0;
        const trimmedLine = line.trim();

        if (trimmedLine !== "" && i > definitionLine && indent <= defIndent) {
          endLine = i - 1;
          break;
        }

        if (indent > defIndent || (trimmedLine === "" && i > startLine)) {
          endLine = i;
        } else if (indent === defIndent && i === startLine) {
          endLine = i;
        }
      }

      endLine = Math.max(startLine, Math.min(endLine, lines.length - 1));

      return { start: startLine, end: endLine };
    } else {
      let bracePos = defLine.indexOf("{");
      let currentLine = definitionLine;

      if (bracePos === -1) {
        currentLine++;
        if (currentLine >= lines.length) return null;
        bracePos = lines[currentLine].indexOf("{");
        if (bracePos === -1) return null;
      }

      let depth = 0;
      let startLine = currentLine;
      let endLine = currentLine;

      for (let i = currentLine; i < lines.length; i++) {
        const line = lines[i];
        for (let j = i === currentLine ? bracePos : 0; j < line.length; j++) {
          if (line[j] === "{") {
            if (depth === 0) startLine = i;
            depth++;
          } else if (line[j] === "}") {
            depth--;
            if (depth === 0) {
              endLine = i;
              return { start: startLine, end: endLine };
            }
          }
        }
      }

      return { start: startLine, end: lines.length - 1 };
    }
  }
}
