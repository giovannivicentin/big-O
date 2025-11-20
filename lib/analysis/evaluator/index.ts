import type { ComplexityClass, BoundsAnalysis, Language } from "../../types";

import { NATIVE_METHOD_COMPLEXITY } from "../../constants";

export class ComplexityEvaluator {
  evaluate(
    code: string,
    bounds: BoundsAnalysis,
    language: Language
  ): ComplexityClass {
    const nativeComplexity = this.checkNativeMethods(code, language);
    if (nativeComplexity) {
      return nativeComplexity;
    }

    if (this.detectFactorial(code)) {
      return "O(n!)";
    }

    if (bounds.recursion.type === "exponential") {
      return "O(2ⁿ)";
    }

    if (bounds.maxLoopDepth >= 2) {
      return "O(n²)";
    }

    if (
      bounds.recursion.type === "divide-conquer" &&
      bounds.loops.length >= 1
    ) {
      return "O(n log n)";
    }

    if (
      bounds.recursion.type === "logarithmic" ||
      this.detectBinarySearch(code)
    ) {
      return "O(log n)";
    }

    if (bounds.maxLoopDepth === 1 || bounds.recursion.type === "linear") {
      return "O(n)";
    }

    return "O(1)";
  }

  private checkNativeMethods(
    code: string,
    language: Language
  ): ComplexityClass | null {
    const codeLower = code.toLowerCase();
    const map = NATIVE_METHOD_COMPLEXITY[language];
    for (const pattern in map) {
      if (!Object.prototype.hasOwnProperty.call(map, pattern)) continue;
      if (codeLower.includes(pattern)) {
        return map[pattern as keyof typeof map] as ComplexityClass;
      }
    }
    return null;
  }

  private detectFactorial(code: string): boolean {
    const codeLower = code.toLowerCase();
    return codeLower.includes("permutation") || codeLower.includes("factorial");
  }

  private detectBinarySearch(code: string): boolean {
    const codeLower = code.toLowerCase();

    const hasLeftRight =
      (codeLower.includes("left") && codeLower.includes("right")) ||
      (codeLower.includes("low") && codeLower.includes("high"));
    const hasMid = codeLower.includes("mid");
    const hasLoop = codeLower.includes("while") || codeLower.includes("for");
    const hasTarget =
      codeLower.includes("target") ||
      codeLower.includes("key") ||
      codeLower.includes("search") ||
      codeLower.includes("find");

    // check if this is actually a sorting algorithm (not just containing "sort" in variable names)
    if (this.isSortingAlgorithm(codeLower)) {
      return false;
    }

    return hasLeftRight && hasMid && hasLoop && hasTarget;
  }

  private isSortingAlgorithm(codeLower: string): boolean {
    const sortFunctionPatterns = [
      /def\s+\w*sort\w*\s*\(/,
      /def\s+\w*merge\w*\s*\(/,
      /function\s+\w*sort\w*\s*\(/,
      /function\s+\w*merge\w*\s*\(/,
      /const\s+\w*sort\w*\s*=/,
      /const\s+\w*merge\w*\s*=/,
      /\w+\s+\w*sort\w*\s*\([^)]\)\s\{/,
      /\w+\s+\w*merge\w*\s*\([^)]\)\s\{/,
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
}
