import type { ComplexityClass } from "../types";

export const SUPPORTED_LANGUAGES = ["javascript", "python", "java"] as const;

export const COMPLEXITY_LEVELS: Array<{
  value: ComplexityClass;
  level: number;
  label: string;
}> = [
  { value: "O(1)", level: 1, label: "Constant" },
  { value: "O(log n)", level: 2, label: "Logarithmic" },
  { value: "O(n)", level: 3, label: "Linear" },
  { value: "O(n log n)", level: 4, label: "Linearithmic" },
  { value: "O(n²)", level: 5, label: "Quadratic" },
  { value: "O(2ⁿ)", level: 6, label: "Exponential" },
  { value: "O(n!)", level: 7, label: "Factorial" },
];

export const KEYWORDS = {
  javascript: [
    "function",
    "const",
    "let",
    "var",
    "if",
    "else",
    "else if",
    "for",
    "while",
    "do",
    "return",
    "break",
    "continue",
    "switch",
    "case",
    "try",
    "catch",
    "finally",
    "class",
    "new",
  ],
  python: [
    "def",
    "if",
    "elif",
    "else",
    "for",
    "while",
    "return",
    "break",
    "continue",
    "in",
    "range",
    "len",
    "try",
    "except",
    "finally",
    "with",
    "class",
  ],
  java: [
    "public",
    "private",
    "protected",
    "static",
    "void",
    "int",
    "long",
    "double",
    "float",
    "boolean",
    "char",
    "class",
    "if",
    "else",
    "for",
    "while",
    "do",
    "return",
    "break",
    "continue",
    "switch",
    "case",
    "try",
    "catch",
    "finally",
  ],
};

export const LOOP_PATTERNS = {
  javascript: [
    /\bfor\s*\(/g,
    /\bwhile\s*\(/g,
    /\bdo\s*\{/g,
    /\bfor\s+\(\s*const|let|var\s+\w+\s+of\s+/g, // for..of
    /\bfor\s+\(\s*const|let|var\s+\w+\s+in\s+/g, // for..in
  ],
  python: [/\bfor\s+[^:]+?\s+in\s+/g, /\bwhile\s+/g], // Python while loops don't use parentheses
  java: [
    /\bfor\s*\(/g, // includes enhanced for
    /\bwhile\s*\(/g,
    /\bdo\s*\{/g,
  ],
};

export const COMPLEXITY_EXPLANATIONS: Record<ComplexityClass, string> = {
  "O(1)":
    "The algorithm performs a fixed number of operations regardless of input size.",
  "O(log n)":
    "The algorithm uses a logarithmic approach (like binary search), dividing the problem in half with each iteration.",
  "O(n)":
    "The algorithm processes each element once, scaling linearly with the input size.",
  "O(n log n)":
    "The algorithm uses an efficient divide-and-conquer approach (like merge sort or quick sort), combining logarithmic divisions with linear merging.",
  "O(n²)":
    "The algorithm contains nested iterations over the data. Each element is compared with every other element.",
  "O(2ⁿ)":
    "The algorithm exhibits exponential growth, typically from recursive calls that branch multiple times (like naive Fibonacci). Performance degrades rapidly with larger inputs.",
  "O(n!)":
    "The algorithm generates all permutations or combinations, resulting in factorial complexity. This is one of the slowest possible complexities and is only practical for very small inputs.",
};

export const OPTIMIZATION_SUGGESTIONS: Record<ComplexityClass, string[]> = {
  "O(1)": [
    "Constant time complexity is optimal. Excellent performance regardless of input size.",
  ],
  "O(log n)": [
    "Logarithmic complexity is very efficient. Great for search operations on sorted data.",
  ],
  "O(n)": [
    "Linear complexity is efficient. This is often the best you can achieve when you need to examine each element.",
  ],
  "O(n log n)": [
    "This is optimal for comparison-based sorting. Good performance for most use cases.",
  ],
  "O(n²)": [
    "Quadratic complexity can be slow for large inputs. Consider more efficient algorithms like hash maps or sorting.",
    "For sorting, consider O(n log n) algorithms like merge sort or quick sort.",
  ],
  "O(2ⁿ)": [
    "Exponential complexity grows very fast. Consider memoization or dynamic programming to optimize.",
    "Look for overlapping subproblems that can be cached.",
  ],
  "O(n!)": [
    "Factorial complexity is extremely slow. Consider using dynamic programming or pruning techniques.",
    "If generating permutations, consider if you really need all of them or if a greedy approach works.",
  ],
};

export const NATIVE_METHOD_COMPLEXITY = {
  javascript: {
    "array.sort": "O(n log n)",
    "array.prototype.sort": "O(n log n)",
    ".sort(": "O(n log n)",
    ".map(": "O(n)",
    ".filter(": "O(n)",
    ".reduce(": "O(n)",
    ".forEach(": "O(n)",
    "set.add(": "O(1)",
    "map.set(": "O(1)",
    "map.get(": "O(1)",
  },
  python: {
    "sorted(": "O(n log n)",
    ".sort(": "O(n log n)",
    "heapq.heappush(": "O(log n)",
    "heapq.heappop(": "O(log n)",
    "bisect.bisect(": "O(log n)",
    "bisect_left(": "O(log n)",
    "bisect_right(": "O(log n)",
  },
  java: {
    "collections.sort": "O(n log n)",
    "arrays.sort": "O(n log n)",
    "hashmap.put(": "O(1)",
    "hashmap.get(": "O(1)",
    "hashset.add(": "O(1)",
  },
} as const;
