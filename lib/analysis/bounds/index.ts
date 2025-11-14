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
    const loops: LoopInfo[] = [];
    const lines = code.split("\n");
    const stack: number[] = [];
    let currentDepth = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim().toLowerCase();

      // detect loop keywords
      const hasLoop =
        line.includes("for") ||
        line.includes("while") ||
        (language === "python" && line.includes("for "));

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

    const functionNames = this.extractFunctionNames(code, language);
    let maxCallCount = 0;
    let hasDivision = false;

    for (const funcName of functionNames) {
      const regex = new RegExp(`\\b${funcName}\\s*\\(`, "g");
      const matches = codeWithoutComments.match(regex);
      const callCount = matches ? matches.length - 1 : 0;
      maxCallCount = Math.max(maxCallCount, callCount);
    }

    const codeLower = codeWithoutComments.toLowerCase();
    // Check for division operator (not comments, which are already stripped)
    // Look for / that's not part of // (which shouldn't exist after stripping, but be safe)
    hasDivision =
      /\/(?![\/\*])/.test(codeWithoutComments) ||
      codeLower.includes("mid") ||
      codeLower.includes("partition");

    // determine recursion type
    // Order matters: check divide-conquer before exponential
    let type: RecursionInfo["type"] = "none";
    if (maxCallCount > 0) {
      // Divide-and-conquer: multiple recursive calls WITH division (merge sort, quick sort)
      if (maxCallCount >= 2 && hasDivision) {
        type = "divide-conquer";
      }
      // Exponential: multiple recursive calls WITHOUT division (fibonacci)
      else if (maxCallCount >= 2) {
        type = "exponential";
      }
      // Logarithmic: single recursive call with division (binary search recursive)
      else if (hasDivision || this.detectBinarySearch(codeWithoutComments)) {
        type = "logarithmic";
      }
      // Linear: single recursive call without division
      else {
        type = "linear";
      }
    }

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
    // Note: This method receives code that may still have comments
    // but it's only checking for keywords, so it should be fine
    const codeLower = code.toLowerCase();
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
}
