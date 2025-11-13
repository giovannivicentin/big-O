"use client";

import type React from "react";

import { useState, useRef, useEffect } from "react";
import { Editor } from "@monaco-editor/react";
import type { editor } from "monaco-editor";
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
import { Play, Settings, GripVertical, Sparkles } from "lucide-react";
import type { Language, Analysis } from "../../lib/types";
import { COMPLEXITY_LEVELS } from "../../lib/constants";
import { AnalysisPipeline } from "../../lib/analysis/pipeline";
import { SyntaxValidator } from "../../lib/validation/syntax-validator";
import { useIsMobile } from "../../hooks/use-mobile";

const LANGUAGES: Array<{ value: Language; label: string }> = [
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
];

const THEMES = [
  { value: "vs-dark", label: "Default Dark" },
  { value: "vs", label: "Default Light" },
  { value: "hc-black", label: "High Contrast" },
];

const DEFAULT_CODE: Record<Language, string> = {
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

interface SyntaxError {
  message: string;
  startLineNumber: number;
  startColumn: number;
  endLineNumber: number;
  endColumn: number;
  severity: string;
}

interface EditorPanelProps {
  width: number;
  language: Language;
  theme: string;
  code: string;
  onCodeChange: (value: string) => void;
  onMount: (editor: editor.IStandaloneCodeEditor, monaco: any) => void;
  onValidate: (markers: editor.IMarker[]) => void;
  errorCount: number;
  isMobile?: boolean;
}

function EditorPanel({
  width,
  language,
  theme,
  code,
  onCodeChange,
  onMount,
  onValidate,
  errorCount,
  isMobile,
}: EditorPanelProps) {
  return (
    <div
      style={isMobile ? undefined : { width: `${width}%` }}
      className={`${isMobile ? "w-full" : ""} flex flex-col`}
    >
      <div className="px-2 sm:px-4 min-h-8 text-xs font-mono border-b flex items-center justify-between">
        <span className="text-muted-foreground text-xs sm:text-sm">
          {language}
        </span>
        {errorCount > 0 && (
          <Badge variant="destructive" className="text-xs">
            {errorCount} Error{errorCount !== 1 ? "s" : ""}
          </Badge>
        )}
      </div>

      {/* Fixed-height editor area with its own scroll */}
      <div
        className={`${
          isMobile ? "h-[75dvh]" : "h-[85dvh]"
        } min-h-[300px] overflow-hidden`}
      >
        <Editor
          height="100%"
          width="100%"
          language={language}
          theme={theme}
          value={code}
          onChange={(v) => onCodeChange(v ?? "")}
          onMount={onMount}
          onValidate={onValidate}
          options={{
            fontSize: 14,
            minimap: { enabled: false },
            automaticLayout: true,
            tabSize: 2,
            scrollBeyondLastLine: false,
            wordWrap: "on",
            renderLineHighlight: "all",
          }}
        />
      </div>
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
  isMobile?: boolean;
}

function AnalysisPanel({
  width,
  analysis,
  isAnalyzing,
  isMobile,
}: AnalysisPanelProps) {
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
    <div
      style={isMobile ? undefined : { width: `${width}%` }}
      className={`${isMobile ? "w-full" : ""} p-3 sm:p-6`}
    >
      {!analysis && !isAnalyzing && (
        <div className="flex items-center justify-center h-full min-h-[200px] text-center">
          <div>
            <div className="text-4xl sm:text-6xl mb-4">🔍</div>
            <h3 className="text-base sm:text-lg font-semibold mb-2">
              Ready to Analyze
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground px-4">
              Write your algorithm and click &quot;Analyze&quot; to see its Big
              O complexity
            </p>
          </div>
        </div>
      )}

      {isAnalyzing && (
        <div className="flex items-center justify-center h-full min-h-[200px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-sm sm:text-base text-muted-foreground">
              Analyzing your code...
            </p>
          </div>
        </div>
      )}

      {analysis && (
        <div className="space-y-4 sm:space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">
                Worst-Case Complexity
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-4 sm:py-8">
              <Badge
                variant="secondary"
                className={`text-2xl sm:text-4xl px-4 sm:px-8 py-2 sm:py-4 ${getComplexityColor(
                  analysis.complexity
                )} text-white`}
              >
                {analysis.complexity}
              </Badge>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">
                Explanation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs sm:text-sm leading-relaxed">
                {analysis.explanation}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">
                Optimization Suggestions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {analysis.suggestions.map((suggestion, index) => (
                  <li
                    key={index}
                    className="text-xs sm:text-sm flex items-start gap-2"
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
              <CardTitle className="text-base sm:text-lg">
                Complexity Reference
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 sm:space-y-3">
                {COMPLEXITY_LEVELS.map((complexity) => (
                  <div
                    key={complexity.value}
                    className="flex items-center gap-2 sm:gap-3"
                  >
                    <div
                      className={`w-3 h-3 sm:w-4 sm:h-4 ${getComplexityColor(
                        complexity.value
                      )} rounded`}
                    ></div>
                    <span className="text-xs sm:text-sm font-medium">
                      {complexity.value}
                    </span>
                    <span className="text-xs text-muted-foreground hidden sm:inline">
                      {complexity.label}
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

export default function BigOAnalyzer() {
  const isMobile = useIsMobile();
  const [language, setLanguage] = useState<Language>("javascript");
  const [theme, setTheme] = useState<string>("vs-dark");
  const [code, setCode] = useState<string>(DEFAULT_CODE.javascript);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [editorWidth, setEditorWidth] = useState<number>(60);
  const [isResizing, setIsResizing] = useState<boolean>(false);
  const [syntaxErrors, setSyntaxErrors] = useState<SyntaxError[]>([]);

  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const pipelineRef = useRef<AnalysisPipeline>(new AnalysisPipeline());
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
  const monacoRef = useRef<any>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isResizing || !containerRef.current) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!containerRef.current) return;
      const containerRect = containerRef.current.getBoundingClientRect();
      const newWidth =
        ((e.clientX - containerRect.left) / containerRect.width) * 100;
      if (newWidth >= 30 && newWidth <= 70) setEditorWidth(newWidth);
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
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
      };
    }
  }, [isResizing]);

  const handleLanguageChange = (newLanguage: Language): void => {
    setLanguage(newLanguage);
    setCode(DEFAULT_CODE[newLanguage]);
    setAnalysis(null);
    setSyntaxErrors([]);
  };

  const handleEditorMount = (
    editorInstance: editor.IStandaloneCodeEditor,
    monaco: any
  ): void => {
    editorRef.current = editorInstance;
    monacoRef.current = monaco;
  };

  const handleValidate = (markers: editor.IMarker[]): void => {
    if (language === "javascript") {
      const errors: SyntaxError[] = markers
        .filter((marker) => marker.severity === 8)
        .map((marker) => ({
          message: marker.message,
          startLineNumber: marker.startLineNumber,
          startColumn: marker.startColumn,
          endLineNumber: marker.endLineNumber,
          endColumn: marker.endColumn,
          severity: "error",
        }));
      setSyntaxErrors(errors);
    } else {
      const monacoErrors: SyntaxError[] = markers
        .filter((marker) => marker.severity === 8)
        .map((marker) => ({
          message: marker.message,
          startLineNumber: marker.startLineNumber,
          startColumn: marker.startColumn,
          endLineNumber: marker.endLineNumber,
          endColumn: marker.endColumn,
          severity: "error",
        }));

      const customErrors = SyntaxValidator.validate(code, language);
      const customErrorsMapped: SyntaxError[] = customErrors.map((error) => ({
        message: error.message,
        startLineNumber: error.startLineNumber,
        startColumn: error.startColumn,
        endLineNumber: error.endLineNumber,
        endColumn: error.endColumn,
        severity: "error",
      }));

      const errorMap = new Map<string, SyntaxError>();
      [...monacoErrors, ...customErrorsMapped].forEach((error) => {
        const key = `${error.startLineNumber}-${error.message}`;
        if (!errorMap.has(key)) {
          errorMap.set(key, error);
        }
      });

      setSyntaxErrors(Array.from(errorMap.values()));
    }
  };

  // Run custom validation and set Monaco markers for Python and Java only
  useEffect(() => {
    if (language === "javascript") return;
    if (!editorRef.current || !monacoRef.current) return;

    const model = editorRef.current.getModel();
    if (!model) return;

    const customErrors = SyntaxValidator.validate(code, language);

    const markers: editor.IMarkerData[] = customErrors.map((error) => ({
      startLineNumber: error.startLineNumber,
      startColumn: error.startColumn,
      endLineNumber: error.endLineNumber,
      endColumn: error.endColumn,
      message: error.message,
      severity: monacoRef.current.MarkerSeverity.Error,
    }));

    monacoRef.current.editor.setModelMarkers(
      model,
      "custom-validator",
      markers
    );
  }, [code, language]);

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
    <div className="min-h-screen flex flex-col bg-background">
      <div className="border-b bg-card p-3 sm:p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold">Analisador Big O</h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Descubra a complexidade de seus algoritmos
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2">
              <Settings className="h-4 w-4 hidden sm:block" />
              <Select value={language} onValueChange={handleLanguageChange}>
                <SelectTrigger className="w-full sm:w-32">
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
              <SelectTrigger className="w-full sm:w-40">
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
            <Button
              onClick={analyzeCode}
              disabled={isAnalyzing || syntaxErrors.length > 0}
              title={
                syntaxErrors.length > 0
                  ? `Fix ${syntaxErrors.length} syntax error${
                      syntaxErrors.length !== 1 ? "s" : ""
                    } before analyzing`
                  : ""
              }
              className="relative rounded-md px-8 py-4 overflow-hidden group bg-primary text-white hover:bg-gradient-to-r hover:from-primary hover:to-primary/80 hover:ring-2 hover:ring-offset-2 hover:ring-primary/50 transition-all ease-out duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:ring-0 disabled:hover:bg-primary w-full sm:w-48 inline-flex items-center justify-center whitespace-nowrap text-sm font-medium disabled:pointer-events-none"
            >
              <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white  opacity-10 rotate-12 group-hover:-translate-x-40 ease disabled:group-hover:translate-x-12"></span>
              <span className="relative inline-flex items-center justify-center gap-2">
                <Sparkles className="h-4 w-4" />
                {isAnalyzing ? "Analisando..." : "Analisar"}
              </span>
            </Button>
          </div>
        </div>
      </div>

      <div
        className={`${isMobile ? "flex flex-col" : "flex"} relative w-full`}
        ref={containerRef}
      >
        <EditorPanel
          width={editorWidth}
          language={language}
          theme={theme}
          code={code}
          onCodeChange={setCode}
          onMount={handleEditorMount}
          onValidate={handleValidate}
          errorCount={syntaxErrors.length}
          isMobile={isMobile}
        />
        {!isMobile && (
          <Resizer isResizing={isResizing} onMouseDown={handleMouseDown} />
        )}
        <AnalysisPanel
          width={100 - editorWidth}
          analysis={analysis}
          isAnalyzing={isAnalyzing}
          isMobile={isMobile}
        />
      </div>
    </div>
  );
}
