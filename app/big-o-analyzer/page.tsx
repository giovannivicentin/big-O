"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Settings, GripVertical } from "lucide-react";

// ============================================================================
// TYPES (types/index.ts)
// ============================================================================

interface Language {
  value: string;
  label: string;
}

interface Theme {
  value: string;
  label: string;
}

interface Analysis {
  timeComplexity: string;
  spaceComplexity: string;
  explanation: string;
  suggestions: string[];
}

interface DefaultCode {
  [key: string]: string;
}

interface ComplexityLevel {
  value: string;
  level: number;
}

// ============================================================================
// CONSTANTS (constants/index.ts)
// ============================================================================

const LANGUAGES: Language[] = [
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
];

const THEMES: Theme[] = [
  { value: "vs-dark", label: "Dark" },
  { value: "light", label: "Light" },
  { value: "monokai", label: "Monokai" },
  { value: "github-dark", label: "GitHub Dark" },
];

const COMPLEXITY_LEVELS: ComplexityLevel[] = [
  { value: "O(1)", level: 1 },
  { value: "O(log n)", level: 2 },
  { value: "O(n)", level: 3 },
  { value: "O(n log n)", level: 4 },
  { value: "O(n²)", level: 5 },
  { value: "O(2^n)", level: 6 },
  { value: "O(n!)", level: 7 },
];

const DEFAULT_CODE: DefaultCode = {
  javascript: `// Example: Binary Search
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  
  return -1;
}`,
  python: `# Example: Bubble Sort
def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr`,
  java: `// Example: Quick Sort
public class QuickSort {
    public static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pi = partition(arr, low, high);
            quickSort(arr, low, pi - 1);
            quickSort(arr, pi + 1, high);
        }
    }
    
    private static int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        
        for (int j = low; j < high; j++) {
            if (arr[j] < pivot) {
                i++;
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
        
        int temp = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = temp;
        
        return i + 1;
    }
}`,
};

// ============================================================================
// ANALYSIS PIPELINE (lib/analysis/pipeline.ts)
// ============================================================================

class CodeAnalyzer {
  private language: string;
  private code: string;

  constructor(code: string, language: string) {
    this.code = code;
    this.language = language;
  }

  analyze(): Analysis {
    const timeComplexity = this.analyzeTimeComplexity();
    const spaceComplexity = this.analyzeSpaceComplexity();
    const explanation = this.generateExplanation(
      timeComplexity,
      spaceComplexity
    );
    const suggestions = this.generateSuggestions(timeComplexity);

    return {
      timeComplexity,
      spaceComplexity,
      explanation,
      suggestions,
    };
  }

  private analyzeTimeComplexity(): string {
    const loopDepth = this.countNestedLoops();
    const hasRecursion = this.detectRecursion();
    const recursionType = this.analyzeRecursionType();

    // O(n!) - Permutations/combinations
    if (this.detectFactorial()) {
      return "O(n!)";
    }

    // O(2^n) - Exponential recursion
    if (recursionType === "exponential") {
      return "O(2^n)";
    }

    // O(n²) - Nested loops
    if (loopDepth >= 2) {
      return "O(n²)";
    }

    // O(n log n) - Divide and conquer with linear work
    if (recursionType === "divide-conquer" && this.hasLinearWork()) {
      return "O(n log n)";
    }

    // O(n) - Single loop or linear recursion
    if (loopDepth === 1 || recursionType === "linear") {
      return "O(n)";
    }

    // O(log n) - Binary search pattern
    if (this.detectBinarySearch()) {
      return "O(log n)";
    }

    // O(1) - Constant time
    return "O(1)";
  }

  private analyzeSpaceComplexity(): string {
    const recursionDepth = this.estimateRecursionDepth();
    const arrayAllocations = this.countArrayAllocations();

    // O(n!) - Factorial space (generating permutations)
    if (this.detectFactorial() && arrayAllocations > 0) {
      return "O(n!)";
    }

    // O(2^n) - Exponential space
    if (recursionDepth === "exponential") {
      return "O(2^n)";
    }

    // O(n²) - 2D arrays or nested structures
    if (this.detect2DArray()) {
      return "O(n²)";
    }

    // O(n log n) - Merge sort space
    if (recursionDepth === "divide-conquer" && arrayAllocations > 0) {
      return "O(n log n)";
    }

    // O(n) - Linear space (arrays, lists)
    if (arrayAllocations > 0 || recursionDepth === "linear") {
      return "O(n)";
    }

    // O(log n) - Logarithmic recursion depth
    if (recursionDepth === "logarithmic") {
      return "O(log n)";
    }

    // O(1) - Constant space
    return "O(1)";
  }

  private countNestedLoops(): number {
    const code = this.code.toLowerCase();
    let maxDepth = 0;
    let currentDepth = 0;

    const loopPatterns = [
      /\bfor\s*\(/g,
      /\bwhile\s*\(/g,
      /\bfor\s+\w+\s+in\s+/g, // Python for in
      /\bfor\s+\w+\s*:\s*\w+/g, // Java for-each
    ];

    const lines = code.split("\n");
    const stack: number[] = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      // Check if line contains a loop
      const hasLoop = loopPatterns.some((pattern) => {
        pattern.lastIndex = 0;
        return pattern.test(line);
      });

      if (hasLoop) {
        currentDepth++;
        stack.push(i);
        maxDepth = Math.max(maxDepth, currentDepth);
      }

      // Decrease depth on closing braces (simplified)
      const openBraces = (line.match(/{/g) || []).length;
      const closeBraces = (line.match(/}/g) || []).length;

      if (closeBraces > openBraces && stack.length > 0) {
        currentDepth = Math.max(0, currentDepth - (closeBraces - openBraces));
      }
    }

    return maxDepth;
  }

  private detectRecursion(): boolean {
    const functionNames = this.extractFunctionNames();

    for (const funcName of functionNames) {
      const regex = new RegExp(`\\b${funcName}\\s*\\(`, "g");
      const matches = this.code.match(regex);
      if (matches && matches.length > 1) {
        return true;
      }
    }

    return false;
  }

  private analyzeRecursionType(): string | null {
    if (!this.detectRecursion()) return null;

    const code = this.code.toLowerCase();

    // Exponential: Multiple recursive calls (like fibonacci)
    const functionBodies = this.extractFunctionBodies();
    for (const body of functionBodies) {
      const funcName = this.extractFunctionNames()[0];
      if (funcName) {
        const regex = new RegExp(`\\b${funcName}\\s*\\(`, "gi");
        const matches = body.match(regex);
        if (matches && matches.length >= 2) {
          return "exponential";
        }
      }
    }

    // Divide and conquer: Recursion with division
    if (
      code.includes("/") ||
      code.includes("//") ||
      code.includes("mid") ||
      code.includes("partition") ||
      code.includes("merge")
    ) {
      return "divide-conquer";
    }

    // Binary search pattern
    if (this.detectBinarySearch()) {
      return "logarithmic";
    }

    // Linear recursion
    return "linear";
  }

  private detectBinarySearch(): boolean {
    const code = this.code.toLowerCase();
    return (
      ((code.includes("left") &&
        code.includes("right") &&
        code.includes("mid")) ||
        (code.includes("low") &&
          code.includes("high") &&
          code.includes("mid"))) &&
      (code.includes("while") || code.includes("if"))
    );
  }

  private detectFactorial(): boolean {
    const code = this.code.toLowerCase();
    return (
      code.includes("permutation") ||
      code.includes("factorial") ||
      (code.includes("range") &&
        this.detectRecursion() &&
        this.hasNestedRecursion())
    );
  }

  private hasNestedRecursion(): boolean {
    const functionBodies = this.extractFunctionBodies();
    for (const body of functionBodies) {
      if (body.includes("for") && this.detectRecursion()) {
        return true;
      }
    }
    return false;
  }

  private hasLinearWork(): boolean {
    const functionBodies = this.extractFunctionBodies();
    for (const body of functionBodies) {
      if (body.includes("for") || body.includes("while")) {
        return true;
      }
    }
    return false;
  }

  private estimateRecursionDepth(): string | null {
    if (!this.detectRecursion()) return null;

    const recursionType = this.analyzeRecursionType();

    if (recursionType === "exponential") return "exponential";
    if (recursionType === "divide-conquer") return "divide-conquer";
    if (recursionType === "logarithmic") return "logarithmic";

    return "linear";
  }

  private countArrayAllocations(): number {
    const code = this.code.toLowerCase();
    let count = 0;

    // JavaScript/Java: new array, []
    count += (code.match(/new\s+\w*\[/g) || []).length;
    count += (code.match(/=\s*\[/g) || []).length;

    // Python: list creation
    count += (code.match(/=\s*\[.*\]/g) || []).length;

    // Java: ArrayList
    count += (code.match(/new\s+arraylist/gi) || []).length;

    return count;
  }

  private detect2DArray(): boolean {
    const code = this.code.toLowerCase();
    return (
      code.includes("[][]") ||
      code.includes("[[") ||
      (this.countNestedLoops() >= 2 && this.countArrayAllocations() > 0)
    );
  }

  private extractFunctionNames(): string[] {
    const names: string[] = [];

    // JavaScript/Java function patterns
    const jsPattern = /function\s+(\w+)/g;
    const arrowPattern = /const\s+(\w+)\s*=\s*\(/g;
    const javaPattern =
      /(?:public|private|protected)?\s*(?:static)?\s*\w+\s+(\w+)\s*\(/g;

    // Python function pattern
    const pyPattern = /def\s+(\w+)/g;

    let match;
    while ((match = jsPattern.exec(this.code)) !== null) names.push(match[1]);
    while ((match = arrowPattern.exec(this.code)) !== null)
      names.push(match[1]);
    while ((match = javaPattern.exec(this.code)) !== null) names.push(match[1]);
    while ((match = pyPattern.exec(this.code)) !== null) names.push(match[1]);

    return names;
  }

  private extractFunctionBodies(): string[] {
    const bodies: string[] = [];
    const lines = this.code.split("\n");
    let inFunction = false;
    let braceCount = 0;
    let currentBody = "";

    for (const line of lines) {
      if (
        line.includes("function") ||
        line.includes("def ") ||
        /(?:public|private|protected)/.test(line)
      ) {
        inFunction = true;
        currentBody = "";
      }

      if (inFunction) {
        currentBody += line + "\n";
        braceCount += (line.match(/{/g) || []).length;
        braceCount -= (line.match(/}/g) || []).length;

        if (braceCount <= 0 && currentBody.length > 0) {
          bodies.push(currentBody);
          inFunction = false;
        }
      }
    }

    return bodies;
  }

  private generateExplanation(
    timeComplexity: string,
    spaceComplexity: string
  ): string {
    const explanations: { [key: string]: string } = {
      "O(1)":
        "The algorithm executes in constant time, performing a fixed number of operations regardless of input size.",
      "O(log n)":
        "The algorithm uses a logarithmic approach (like binary search), dividing the problem space in half with each iteration.",
      "O(n)":
        "The algorithm processes each element once, resulting in linear time proportional to the input size.",
      "O(n log n)":
        "The algorithm uses an efficient divide-and-conquer approach (like merge sort or quick sort), combining logarithmic divisions with linear merging.",
      "O(n²)":
        "The algorithm contains nested iterations over the data, resulting in quadratic time complexity. Each element is compared with every other element.",
      "O(2^n)":
        "The algorithm exhibits exponential growth, typically from recursive calls that branch multiple times (like naive Fibonacci). Performance degrades rapidly with larger inputs.",
      "O(n!)":
        "The algorithm generates all permutations or combinations, resulting in factorial complexity. This is one of the slowest possible complexities and is only practical for very small inputs.",
    };

    return (
      explanations[timeComplexity] || "Unable to determine complexity pattern."
    );
  }

  private generateSuggestions(timeComplexity: string): string[] {
    const suggestions: string[] = [];

    switch (timeComplexity) {
      case "O(n!)":
        suggestions.push(
          "Factorial complexity is extremely slow. Consider using dynamic programming or pruning techniques."
        );
        suggestions.push(
          "If generating permutations, consider if you really need all of them or if a greedy approach works."
        );
        break;
      case "O(2^n)":
        suggestions.push(
          "Exponential complexity grows very fast. Consider memoization or dynamic programming to optimize."
        );
        suggestions.push(
          "Look for overlapping subproblems that can be cached."
        );
        break;
      case "O(n²)":
        suggestions.push(
          "Quadratic complexity can be slow for large inputs. Consider more efficient algorithms like hash maps or sorting."
        );
        suggestions.push(
          "For sorting, consider O(n log n) algorithms like merge sort or quick sort."
        );
        break;
      case "O(n log n)":
        suggestions.push(
          "This is optimal for comparison-based sorting. Good performance for most use cases."
        );
        break;
      case "O(n)":
        suggestions.push(
          "Linear complexity is efficient. This is often the best you can achieve when you need to examine each element."
        );
        break;
      case "O(log n)":
        suggestions.push(
          "Logarithmic complexity is very efficient. Great for search operations on sorted data."
        );
        break;
      case "O(1)":
        suggestions.push(
          "Constant time complexity is optimal. Excellent performance regardless of input size."
        );
        break;
    }

    if (suggestions.length === 0) {
      suggestions.push("Code structure looks reasonable for its purpose.");
    }

    return suggestions;
  }
}

class AnalysisPipeline {
  async analyze(code: string, language: string): Promise<Analysis> {
    console.log("[Pipeline] Starting static code analysis...");

    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 800));

    const analyzer = new CodeAnalyzer(code, language);
    const analysis = analyzer.analyze();

    console.log("[Pipeline] Analysis complete!");
    console.log("Time Complexity:", analysis.timeComplexity);
    console.log("Space Complexity:", analysis.spaceComplexity);

    return analysis;
  }
}

// ============================================================================
// COMPONENTS
// ============================================================================

interface EditorPanelProps {
  width: number;
  language: string;
  theme: string;
  code: string;
  onCodeChange: (value: string) => void;
}

function EditorPanel({
  width,
  language,
  theme,
  code,
  onCodeChange,
}: EditorPanelProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const getThemeStyles = () => {
    switch (theme) {
      case "light":
        return {
          background: "#ffffff",
          color: "#24292e",
          border: "1px solid #e1e4e8",
        };
      case "monokai":
        return {
          background: "#272822",
          color: "#f8f8f2",
          border: "1px solid #3e3d32",
        };
      case "github-dark":
        return {
          background: "#0d1117",
          color: "#c9d1d9",
          border: "1px solid #30363d",
        };
      default:
        return {
          background: "#1e1e1e",
          color: "#d4d4d4",
          border: "1px solid #333333",
        };
    }
  };

  const styles = getThemeStyles();

  return (
    <div style={{ width: `${width}%` }} className="h-full flex flex-col">
      <div
        className="px-4 py-2 text-xs font-mono border-b"
        style={{
          background: styles.background,
          color: styles.color,
          borderBottom: styles.border,
        }}
      >
        {language}
      </div>
      <textarea
        ref={textareaRef}
        value={code}
        onChange={(e) => onCodeChange(e.target.value)}
        spellCheck={false}
        className="flex-1 w-full p-4 font-mono text-sm resize-none outline-none"
        style={{
          background: styles.background,
          color: styles.color,
          caretColor: styles.color,
          tabSize: 2,
        }}
      />
    </div>
  );
}

interface ResizerProps {
  isResizing: boolean;
  onMouseDown: (e: React.MouseEvent) => void;
}

function Resizer({ isResizing, onMouseDown }: ResizerProps) {
  return (
    <div
      className={`w-1 bg-border hover:bg-primary cursor-col-resize flex items-center justify-center transition-colors ${
        isResizing ? "bg-primary" : ""
      }`}
      onMouseDown={onMouseDown}
    >
      <div className="absolute z-10 flex items-center justify-center w-6 h-12 bg-background border rounded-md shadow-sm">
        <GripVertical className="h-4 w-4 text-muted-foreground" />
      </div>
    </div>
  );
}

interface AnalysisPanelProps {
  width: number;
  analysis: Analysis | null;
  isAnalyzing: boolean;
}

function AnalysisPanel({ width, analysis, isAnalyzing }: AnalysisPanelProps) {
  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case "O(1)":
        return "bg-green-500";
      case "O(log n)":
        return "bg-blue-500";
      case "O(n)":
        return "bg-yellow-500";
      case "O(n log n)":
        return "bg-orange-400";
      case "O(n²)":
        return "bg-orange-600";
      case "O(2^n)":
        return "bg-red-500";
      case "O(n!)":
        return "bg-red-700";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div style={{ width: `${width}%` }} className="p-6 overflow-y-auto">
      {!analysis && !isAnalyzing && (
        <div className="flex items-center justify-center h-full text-center">
          <div>
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold mb-2">Ready to Analyze</h3>
            <p className="text-muted-foreground">
              Write your algorithm and click "Analyze" to see its Big-O
              complexity
            </p>
          </div>
        </div>
      )}

      {isAnalyzing && (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Analyzing your code...</p>
          </div>
        </div>
      )}

      {analysis && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Worst-Case Complexity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-medium">Time Complexity:</span>
                <Badge variant="secondary" className="text-lg px-4 py-1.5">
                  {analysis.timeComplexity}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium">Space Complexity:</span>
                <Badge variant="outline" className="text-lg px-4 py-1.5">
                  {analysis.spaceComplexity}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Explanation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">{analysis.explanation}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Optimization Suggestions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {analysis.suggestions.map((suggestion, index) => (
                  <li key={index} className="text-sm flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Complexity Reference</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {COMPLEXITY_LEVELS.map((complexity) => (
                  <div
                    key={complexity.value}
                    className="flex items-center gap-3"
                  >
                    <div
                      className={`w-4 h-4 ${getComplexityColor(
                        complexity.value
                      )} rounded`}
                    ></div>
                    <span className="text-sm font-medium">
                      {complexity.value}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {complexity.value === "O(1)" && "Constant"}
                      {complexity.value === "O(log n)" && "Logarithmic"}
                      {complexity.value === "O(n)" && "Linear"}
                      {complexity.value === "O(n log n)" && "Linearithmic"}
                      {complexity.value === "O(n²)" && "Quadratic"}
                      {complexity.value === "O(2^n)" && "Exponential"}
                      {complexity.value === "O(n!)" && "Factorial"}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MAIN CONTAINER
// ============================================================================

export default function BigOAnalyzer() {
  const [language, setLanguage] = useState<string>("javascript");
  const [theme, setTheme] = useState<string>("vs-dark");
  const [code, setCode] = useState<string>(DEFAULT_CODE.javascript);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [editorWidth, setEditorWidth] = useState<number>(60);
  const [isResizing, setIsResizing] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const pipelineRef = useRef<AnalysisPipeline>(new AnalysisPipeline());

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isResizing || !containerRef.current) return;

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      if (!containerRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const newWidth =
        ((e.clientX - containerRect.left) / containerRect.width) * 100;

      if (newWidth >= 30 && newWidth <= 70) {
        setEditorWidth(newWidth);
      }
    });
  };

  const handleMouseUp = () => {
    setIsResizing(false);
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  useEffect(() => {
    if (isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
        if (rafRef.current) {
          cancelAnimationFrame(rafRef.current);
        }
      };
    }
  }, [isResizing]);

  const handleLanguageChange = (newLanguage: string): void => {
    setLanguage(newLanguage);
    setCode(DEFAULT_CODE[newLanguage] || "");
    setAnalysis(null);
  };

  const analyzeCode = async (): Promise<void> => {
    setIsAnalyzing(true);
    try {
      const result = await pipelineRef.current.analyze(code, language);
      setAnalysis(result);
    } catch (error) {
      console.error("Analysis failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      <div className="border-b bg-card p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Big-O Analyzer</h1>
            <p className="text-muted-foreground">
              Static code analysis for time and space complexity
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              <Select value={language} onValueChange={handleLanguageChange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {LANGUAGES.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                      {lang.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Select value={theme} onValueChange={setTheme}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {THEMES.map((t) => (
                  <SelectItem key={t.value} value={t.value}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={analyzeCode} disabled={isAnalyzing}>
              <Play className="h-4 w-4 mr-2" />
              {isAnalyzing ? "Analyzing..." : "Analyze"}
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex relative" ref={containerRef}>
        <EditorPanel
          width={editorWidth}
          language={language}
          theme={theme}
          code={code}
          onCodeChange={setCode}
        />

        <Resizer isResizing={isResizing} onMouseDown={handleMouseDown} />

        <AnalysisPanel
          width={100 - editorWidth}
          analysis={analysis}
          isAnalyzing={isAnalyzing}
        />
      </div>
    </div>
  );
}
