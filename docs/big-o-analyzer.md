## Big‑O Analyzer — Architecture and Data Flow

This document explains how the Big‑O Analyzer page (`app/big-o-analyzer/page.tsx`) interacts with the analysis pipeline under `lib/analysis`. It covers the UI flow, the analysis stages, key modules, data contracts, and how to extend the system.

### High‑Level Overview

- **UI (Next.js page)**: `app/big-o-analyzer/page.tsx` renders the Monaco editor, language/theme selectors, and a results panel. When you click Analyze, it calls the analysis pipeline.
- **Pipeline (modular static analysis)**: `lib/analysis/pipeline.ts` orchestrates a series of focused modules:
  - `parser` → produces a simple AST from source text
  - `normalizer` → converts AST to a language‑agnostic IR node list
  - `ir` → builds a trivial IR graph with entry/exit
  - `cfg` → annotates graph edges to represent control flow patterns
  - `bounds` → detects loops and recursion heuristically from raw code
  - `evaluator` → maps structural/bounds facts to a Big‑O class
- **Presentation**: The page displays worst‑case complexity, a human explanation, and optimization suggestions using `lib/constants` mappings.

### End‑to‑End Flow

1. The user edits code and selects a language in the UI.
2. Clicking Analyze invokes `AnalysisPipeline.analyze(code, language)`.
3. The pipeline executes the following stages:
   - Parse → Normalize → IR → CFG → Bounds → Evaluate.
4. The pipeline returns an `Analysis` object:
   - `complexity` (e.g., `O(n log n)`)
   - `explanation` (human description)
   - `suggestions` (optimization hints)
5. The page renders badges, explanation, and suggestions.

### UI: `app/big-o-analyzer/page.tsx`

- Uses `@monaco-editor/react` for editing and supports 3 languages: `javascript`, `python`, `java`.
- Calls `pipelineRef.current.analyze(code, language)` to compute results.
- Shows a spinner during analysis and a color‑coded badge for the Big‑O class.
- Uses constants from `lib/constants` to show the reference list of complexity classes.

### Pipeline Orchestration: `lib/analysis/pipeline.ts`

Responsibilities:

- Coordinates all analysis stages.
- Handles errors and returns a safe default with guidance if something fails.
- Maps the final `ComplexityClass` to an explanation and suggestions via `lib/constants`.

Key sequence (simplified):

- `ParserFactory.parse(code, language)` → `ASTNode`
- `ASTNormalizer.normalize(ast)` → `IRNode[]`
- `IRBuilder.build(irNodes)` → `ControlFlowGraph`
- `CFGBuilder.buildCFG(cfg)` → `ControlFlowGraph` (with annotated edges)
- `BoundsAnalyzer.analyze(code, language)` → loop/recursion facts
- `ComplexityEvaluator.evaluate(code, bounds, language)` → `ComplexityClass`

### Parsing: `lib/analysis/parser/*`

- `ParserFactory` dispatches to `JavaScriptParser`, `PythonParser`, or `JavaParser`.
- Parsers first strip comments and string literals to avoid false positives (e.g., method names inside strings or commented code), then tokenize with regex splits and keyword sets from `lib/constants`.
- The produced AST is intentionally coarse: it identifies programs, function declarations, loops, and a few other node kinds (`ASTNodeType`).

Why simple parsing? The system trades completeness for portability and speed, keeping the downstream IR generic and the bounds/evaluator stages heuristic‑driven.

### Normalization: `lib/analysis/normalizer`

- Converts language‑specific `ASTNode`s to language‑agnostic `IRNode`s (`IRNodeType.FUNCTION_DEF`, `LOOP`, `CONDITIONAL`, `CALL`, `STATEMENT`).
- Produces a flat list of IR nodes with stable IDs and minimal metadata (e.g., `functionName`, `loopType`).

### IR Building: `lib/analysis/ir`

- Wraps IR nodes into a minimal `ControlFlowGraph` with synthetic `ENTRY` and `EXIT` nodes.
- Creates naive sequential edges between node IDs for a simple baseline graph.

### Control‑Flow Graph (CFG): `lib/analysis/cfg`

- Enhances sequential flow with basic patterns:
  - `CONDITIONAL` nodes branch to the next two nodes (true/false edges).
  - `LOOP` nodes add a forward edge and a back edge to model iteration.
- Provides `analyzeCFGStructure` utility to count loops, branches, and detect recursion from call/define pairs.

### Bounds Analysis: `lib/analysis/bounds`

- Scans raw source text (not AST) to detect:
  - Loop occurrences and nesting depth heuristically.
  - Recursion patterns via function name extraction and self‑call counts.
  - Divide‑and‑conquer hints (e.g., presence of division or partition logic).
- Returns `BoundsAnalysis` with `loops[]`, `recursion{}`, and `maxLoopDepth`.
- Note: With the parser’s comment/string stripping, accidental matches are reduced, so loop and recursion detection is more reliable.

### Complexity Evaluation: `lib/analysis/evaluator`

- Combines code heuristics and `BoundsAnalysis` to produce a `ComplexityClass`:
  - Centralized native method recognition via `lib/constants.NATIVE_METHOD_COMPLEXITY` for JS/Python/Java (e.g., `.sort()`, `sorted()`, `Collections.sort`, `heapq`, `bisect`, common map/set operations).
  - Flags factorial or exponential recursion patterns.
  - Uses loop nesting depth and divide‑and‑conquer hints to choose between `O(n)`, `O(n log n)`, `O(n²)`, etc.
- Returns a single worst‑case Big‑O class.

### Constants and Data Contracts

- `lib/constants`:
  - `SUPPORTED_LANGUAGES`, `COMPLEXITY_LEVELS` for UI and reference.
  - `KEYWORDS`, `LOOP_PATTERNS` expanded to better cover control structures (try/catch/finally, class, enhanced for, JS for..of/in) and operators.
  - `COMPLEXITY_EXPLANATIONS`, `OPTIMIZATION_SUGGESTIONS` for results.
  - `NATIVE_METHOD_COMPLEXITY` centralized mappings for common library methods and their typical time complexity by language.
- `lib/types/index.ts` defines the shared types across modules:
  - `Language`, `ComplexityClass`, `Analysis`
  - Token/AST/IR node shapes and enums (`TokenType`, `ASTNodeType`, `IRNodeType`)
  - CFG structures (`CFGEdge`, `ControlFlowGraph`)
  - Bounds results (`LoopInfo`, `RecursionInfo`, `BoundsAnalysis`)

### Returned Shape to the UI

The page expects an `Analysis` object:

```ts
type ComplexityClass =
  | "O(1)"
  | "O(log n)"
  | "O(n)"
  | "O(n log n)"
  | "O(n²)"
  | "O(2^n)"
  | "O(n!)";

interface Analysis {
  complexity: ComplexityClass;
  explanation: string;
  suggestions: string[];
}
```

The pipeline guarantees this contract even on failure, returning a helpful fallback message.

### Adding a New Language

- Implement a parser: `lib/analysis/parser/<lang>-parser.ts` that returns an `ASTNode` tree for your language. Keep it simple: identify functions, loops, and conditionals.
- Register it in `lib/analysis/parser/index.ts` (`ParserFactory`).
- Extend constants:
  - Add language to `SUPPORTED_LANGUAGES` (for UI enablement).
  - Add keyword and loop patterns if needed.
- Optionally augment heuristics in `bounds` and `evaluator` if your language has unique idioms.

### Limitations and Design Notes

- The parsing and CFG are heuristic, not full compilers; they aim for quick, pedagogical feedback.
- Results are best‑effort worst‑case estimates; edge‑case code or metaprogramming won’t be fully understood.
- The evaluator prioritizes recognizability (e.g., sort calls, binary search markers) over exhaustive correctness.

### Example Walkthrough (Binary Search)

Given a typical binary search snippet in JavaScript:

```javascript
function binarySearch(arr, target) {
  let left = 0,
    right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
```

The system will:

- Parse function and loop → AST
- Normalize to IR nodes (`FUNCTION_DEF`, `LOOP`, `CONDITIONAL`)
- Build CFG with a back edge for the loop
- Bounds analyzer sees a single loop and “binary search” markers (`left/right/mid`)
- Evaluator maps to **O(log n)** and returns matching explanation/suggestions

### Files at a Glance

- UI: `app/big-o-analyzer/page.tsx`
- Pipeline: `lib/analysis/pipeline.ts`
- Parsers: `lib/analysis/parser/{javascript,python,java}-parser.ts`, `lib/analysis/parser/index.ts`
- Normalizer: `lib/analysis/normalizer/index.ts`
- IR: `lib/analysis/ir/index.ts`
- CFG: `lib/analysis/cfg/index.ts`
- Bounds: `lib/analysis/bounds/index.ts`
- Evaluator: `lib/analysis/evaluator/index.ts`
- Shared types: `lib/types/index.ts`
- Constants: `lib/constants/index.ts`

---

If you’re integrating the analyzer elsewhere, import and use the pipeline directly:

```ts
import { AnalysisPipeline } from "@/lib/analysis/pipeline";

const pipeline = new AnalysisPipeline();
const result = await pipeline.analyze(sourceCode, language);
// result: { complexity, explanation, suggestions }
```
