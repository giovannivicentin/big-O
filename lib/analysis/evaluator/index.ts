import type { ComplexityClass, BoundsAnalysis, Language } from "../../types";

const NATIVE_METHOD_COMPLEXITY: Record<string, ComplexityClass> = {
  sort: "O(n log n)",
  "array.sort": "O(n log n)",
  sorted: "O(n log n)",
  "list.sort": "O(n log n)",
  "collections.sort": "O(n log n)",
  "arrays.sort": "O(n log n)",
};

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
      return "O(2^n)";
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

    if (bounds.maxLoopDepth === 1 || bounds.recursion.type === "linear") {
      return "O(n)";
    }

    if (
      bounds.recursion.type === "logarithmic" ||
      this.detectBinarySearch(code)
    ) {
      return "O(log n)";
    }

    return "O(1)";
  }

  private checkNativeMethods(
    code: string,
    language: Language
  ): ComplexityClass | null {
    const codeLower = code.toLowerCase();

    if (
      language === "javascript" &&
      (codeLower.includes(".sort(") || codeLower.includes("array.sort"))
    ) {
      return "O(n log n)";
    }

    if (
      language === "python" &&
      (codeLower.includes("sorted(") || codeLower.includes(".sort("))
    ) {
      return "O(n log n)";
    }

    if (
      language === "java" &&
      (codeLower.includes("collections.sort") ||
        codeLower.includes("arrays.sort"))
    ) {
      return "O(n log n)";
    }

    return null;
  }

  private detectFactorial(code: string): boolean {
    const codeLower = code.toLowerCase();
    return codeLower.includes("permutation") || codeLower.includes("factorial");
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
