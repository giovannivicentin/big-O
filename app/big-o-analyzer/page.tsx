"use client";

import { useState, useRef, useEffect } from "react";
import { Editor } from "@monaco-editor/react";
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

const LANGUAGES: Language[] = [
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C++" },
  { value: "c", label: "C" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
];

const THEMES: Theme[] = [
  { value: "vs-dark", label: "Dark" },
  { value: "light", label: "Light" },
  { value: "hc-black", label: "High Contrast Dark" },
  { value: "hc-light", label: "High Contrast Light" },
  { value: "monokai", label: "Monokai" },
  { value: "dracula", label: "Dracula" },
  { value: "solarized-dark", label: "Solarized Dark" },
  { value: "solarized-light", label: "Solarized Light" },
  { value: "github-dark", label: "GitHub Dark" },
  { value: "github-light", label: "GitHub Light" },
  { value: "one-dark-pro", label: "One Dark Pro" },
  { value: "material-theme", label: "Material Theme" },
  { value: "min-theme", label: "Minimal" },
  { value: "next-theme", label: "Next.js" },
  { value: "min-theme-dark", label: "Min Theme Dark" },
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
};

export default function BigOAnalyzer() {
  const [language, setLanguage] = useState<string>("javascript");
  const [theme, setTheme] = useState<string>("vs-dark");
  const [code, setCode] = useState<string>(DEFAULT_CODE.javascript);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [editorWidth, setEditorWidth] = useState<number>(60);
  const [isResizing, setIsResizing] = useState<boolean>(false);
  const editorRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const handleError = (e: ErrorEvent) => {
      if (
        e.message ===
        "ResizeObserver loop completed with undelivered notifications."
      ) {
        e.stopImmediatePropagation();
      }
    };
    window.addEventListener("error", handleError);
    return () => window.removeEventListener("error", handleError);
  }, []);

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

      // Constrain between 30% and 70% for usability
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

  const handleEditorDidMount = (editor: any, monaco: any): void => {
    editorRef.current = editor;

    monaco.editor.defineTheme("min-theme-dark", {
      base: "vs-dark",
      inherit: true,
      rules: [
        { token: "comment", foreground: "6B737C", fontStyle: "italic" },
        { token: "keyword", foreground: "F97583" },
        { token: "string", foreground: "9DB1C5" },
        { token: "number", foreground: "F8F8F8" },
        { token: "type", foreground: "B392F0" },
        { token: "function", foreground: "B392F0" },
        { token: "variable", foreground: "79B8FF" },
        { token: "operator", foreground: "BBBBBB" },
        { token: "identifier", foreground: "F8F8F8" },
        { token: "constant", foreground: "79B8FF" },
        { token: "support.function", foreground: "B392F0" },
        { token: "entity.name.tag", foreground: "FFAB70" },
        { token: "string.quoted", foreground: "FFAB70" },
        { token: "variable.parameter.function", foreground: "FF9800" },
        { token: "punctuation.definition.arguments", foreground: "BBBBBB" },
        { token: "punctuation.separator", foreground: "BBBBBB" },
        { token: "markup.bold", foreground: "FF7A84", fontStyle: "bold" },
        { token: "markup.italic", fontStyle: "italic" },
        {
          token: "meta.link.inline",
          foreground: "1976D2",
          fontStyle: "underline",
        },
      ],
      colors: {
        "editor.background": "#1f1f1f",
        "editor.foreground": "#F8F8F8",
        "editor.lineHighlightBorder": "#303030",
        "editor.selectionBackground": "#212121",
        "editorLineNumber.foreground": "#727272",
        "editorCursor.foreground": "#fafafa",
        "editor.selectionHighlightBackground": "#292929",
        "editorIndentGuide.background": "#2a2a2a",
        "editorIndentGuide.activeBackground": "#444444",
        "editorRuler.foreground": "#2a2a2a",
        "scrollbar.shadow": "#1f1f1f",
        "editorSuggestWidget.background": "#1a1a1a",
        "peekView.border": "#444444",
        "peekViewEditor.background": "#242424",
      },
    });
  };

  const handleLanguageChange = (newLanguage: string): void => {
    setLanguage(newLanguage);
    setCode(DEFAULT_CODE[newLanguage] || "");
    setAnalysis(null);
  };

  const analyzeCode = async (): Promise<void> => {
    setIsAnalyzing(true);

    // Simulate analysis delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mock analysis results based on code patterns
    const mockAnalysis: Analysis = {
      timeComplexity: detectTimeComplexity(code),
      spaceComplexity: detectSpaceComplexity(code),
      explanation: generateExplanation(code),
      suggestions: generateSuggestions(code),
    };

    setAnalysis(mockAnalysis);
    setIsAnalyzing(false);
  };

  const detectTimeComplexity = (code: string): string => {
    if (code.includes("for") && code.match(/for[\s\S]*for/)) {
      return "O(n²)";
    } else if (
      code.includes("while") &&
      (code.includes("left") || code.includes("right"))
    ) {
      return "O(log n)";
    } else if (code.includes("for") || code.includes("while")) {
      return "O(n)";
    }
    return "O(1)";
  };

  const detectSpaceComplexity = (code: string): string => {
    if (code.includes("recursion") || code.match(/function[\s\S]*function/)) {
      return "O(log n)";
    } else if (code.includes("array") || code.includes("[]")) {
      return "O(n)";
    }
    return "O(1)";
  };

  const generateExplanation = (code: string): string => {
    if (
      code.includes("binarySearch") ||
      (code.includes("while") && code.includes("mid"))
    ) {
      return "Binary search algorithm divides the search space in half with each iteration, resulting in logarithmic time complexity.";
    } else if (code.includes("bubble") || code.match(/for[\s\S]*for/)) {
      return "Nested loops iterate through the array multiple times, comparing adjacent elements, resulting in quadratic time complexity.";
    }
    return "The algorithm processes each element once, resulting in linear time complexity.";
  };

  const generateSuggestions = (code: string): string[] => {
    const suggestions: string[] = [];
    if (code.match(/for[\s\S]*for/)) {
      suggestions.push(
        "Consider using more efficient sorting algorithms like quicksort or mergesort"
      );
    }
    if (!code.includes("const") && !code.includes("let")) {
      suggestions.push("Use const/let for better variable scoping");
    }
    if (suggestions.length === 0) {
      suggestions.push("Code looks efficient for its purpose");
    }
    return suggestions;
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <div className="border-b bg-card p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Big-O Analyzer</h1>
            <p className="text-muted-foreground">
              Analyze the time and space complexity of your algorithms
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

      {/* Main Content */}
      <div className="flex-1 flex relative" ref={containerRef}>
        {/* Editor - Dynamic width */}
        <div style={{ width: `${editorWidth}%` }}>
          <Editor
            height="100%"
            language={language}
            theme={theme}
            value={code}
            onChange={(value) => setCode(value || "")}
            onMount={handleEditorDidMount}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: "on",
              roundedSelection: false,
              scrollBeyondLastLine: false,
              automaticLayout: true,
              tabSize: 2,
              wordWrap: "on",
            }}
          />
        </div>

        <div
          className={`w-1 bg-border hover:bg-primary cursor-col-resize flex items-center justify-center transition-colors ${
            isResizing ? "bg-primary" : ""
          }`}
          onMouseDown={handleMouseDown}
        >
          <div className="absolute z-10 flex items-center justify-center w-6 h-12 bg-background border rounded-md shadow-sm">
            <GripVertical className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        {/* Analysis Panel - Dynamic width */}
        <div
          style={{ width: `${100 - editorWidth}%` }}
          className="p-6 overflow-y-auto"
        >
          {!analysis && !isAnalyzing && (
            <div className="flex items-center justify-center h-full text-center">
              <div>
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-lg font-semibold mb-2">Ready to Analyze</h3>
                <p className="text-muted-foreground">
                  Write your algorithm in the editor and click "Analyze" to see
                  its Big-O complexity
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
                  <CardTitle className="text-lg">Complexity Analysis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Time Complexity:</span>
                    <Badge variant="secondary" className="text-lg px-3 py-1">
                      {analysis.timeComplexity}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Space Complexity:</span>
                    <Badge variant="outline" className="text-lg px-3 py-1">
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
                  <p className="text-sm leading-relaxed">
                    {analysis.explanation}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Suggestions</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {analysis.suggestions.map((suggestion, index) => (
                      <li
                        key={index}
                        className="text-sm flex items-start gap-2"
                      >
                        <span className="text-primary mt-1">•</span>
                        <span>{suggestion}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Complexity Chart</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 bg-green-500 rounded"></div>
                      <span className="text-sm">O(1) - Constant</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 bg-blue-500 rounded"></div>
                      <span className="text-sm">O(log n) - Logarithmic</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                      <span className="text-sm">O(n) - Linear</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 bg-orange-500 rounded"></div>
                      <span className="text-sm">O(n log n) - Linearithmic</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 bg-red-500 rounded"></div>
                      <span className="text-sm">O(n²) - Quadratic</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
