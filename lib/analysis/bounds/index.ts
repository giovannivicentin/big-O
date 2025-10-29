import type {
  Language,
  BoundsAnalysis,
  LoopInfo,
  RecursionInfo,
} from "../../types";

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
    const functionNames = this.extractFunctionNames(code, language);
    let maxCallCount = 0;
    let hasDivision = false;

    for (const funcName of functionNames) {
      const regex = new RegExp(`\\b${funcName}\\s*\\(`, "g");
      const matches = code.match(regex);
      const callCount = matches ? matches.length - 1 : 0;
      maxCallCount = Math.max(maxCallCount, callCount);
    }

    const codeLower = code.toLowerCase();
    hasDivision =
      codeLower.includes("/") ||
      codeLower.includes("//") ||
      codeLower.includes("mid") ||
      codeLower.includes("partition");

    // determine recursion type
    let type: RecursionInfo["type"] = "none";
    if (maxCallCount > 0) {
      if (maxCallCount >= 2) {
        type = "exponential";
      } else if (hasDivision) {
        type = "divide-conquer";
      } else if (this.detectBinarySearch(code)) {
        type = "logarithmic";
      } else {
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
