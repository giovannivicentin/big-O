import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Network,
  GitBranch,
  TrendingUp,
  FileCode,
  Layers,
} from "lucide-react";

export default function HowItWorks() {
  return (
    <article className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            How Big-O Analyzer Works
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Discover the sophisticated multi-stage analysis pipeline that powers
            the Big-O Analyzer. Learn how we transform your source code into
            complexity analysis.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
        {/* Overview */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            Overview
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p>
              The Big-O Analyzer uses a sophisticated static analysis pipeline
              to determine the time complexity of your algorithms. Unlike
              runtime profiling, this tool analyzes your code statically—without
              executing it—to provide instant feedback on algorithmic
              complexity.
            </p>
            <p>
              The analysis process consists of six main stages, each building
              upon the previous one to transform raw source code into a
              complexity classification. This approach allows us to provide
              fast, accurate analysis while supporting multiple programming
              languages.
            </p>
          </div>
        </section>

        {/* Analysis Pipeline */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-semibold text-foreground">
            The Analysis Pipeline
          </h2>
          <div className="space-y-6">
            {/* Stage 1: Parsing */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500 text-white">
                    <FileCode className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Stage 1: Parsing</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      Source Code → Abstract Syntax Tree
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-foreground mb-4">
                  The first stage converts your source code into an Abstract
                  Syntax Tree (AST). Each language has its own parser
                  (JavaScript, Python, or Java) that:
                </p>
                <ul className="space-y-2 ml-6 list-disc text-base text-foreground">
                  <li>
                    Strips comments and string literals to avoid false positives
                  </li>
                  <li>
                    Tokenizes the code using regex patterns and keyword
                    recognition
                  </li>
                  <li>
                    Identifies key structures: functions, loops, conditionals,
                    and statements
                  </li>
                  <li>
                    Produces a language-specific AST with node types and
                    metadata
                  </li>
                </ul>
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong>Why simple parsing?</strong> We trade completeness
                    for portability and speed. The parser focuses on structural
                    elements that affect complexity, not full language
                    semantics.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Stage 2: Normalization */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500 text-white">
                    <Layers className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">
                      Stage 2: Normalization
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      AST → Intermediate Representation
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-foreground mb-4">
                  The normalization stage transforms language-specific AST nodes
                  into a language-agnostic Intermediate Representation (IR).
                  This allows the rest of the pipeline to work uniformly across
                  all supported languages.
                </p>
                <ul className="space-y-2 ml-6 list-disc text-base text-foreground">
                  <li>
                    Maps language-specific constructs to generic IR node types
                  </li>
                  <li>
                    IR node types include:{" "}
                    <code className="bg-muted px-1 rounded">FUNCTION_DEF</code>,{" "}
                    <code className="bg-muted px-1 rounded">LOOP</code>,{" "}
                    <code className="bg-muted px-1 rounded">CONDITIONAL</code>,{" "}
                    <code className="bg-muted px-1 rounded">CALL</code>,{" "}
                    <code className="bg-muted px-1 rounded">STATEMENT</code>
                  </li>
                  <li>
                    Preserves essential metadata like function names and loop
                    types
                  </li>
                  <li>Produces a flat list of IR nodes with stable IDs</li>
                </ul>
                <div className="mt-4 flex gap-2 flex-wrap">
                  <Badge variant="outline">FUNCTION_DEF</Badge>
                  <Badge variant="outline">LOOP</Badge>
                  <Badge variant="outline">CONDITIONAL</Badge>
                  <Badge variant="outline">CALL</Badge>
                  <Badge variant="outline">STATEMENT</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Stage 3: IR Building */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500 text-white">
                    <Network className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">
                      Stage 3: IR Building
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      IR Nodes → Control Flow Graph
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-foreground mb-4">
                  The IR builder constructs a minimal Control Flow Graph (CFG)
                  from the IR nodes. This graph represents the program's
                  structure with:
                </p>
                <ul className="space-y-2 ml-6 list-disc text-base text-foreground">
                  <li>
                    Synthetic{" "}
                    <code className="bg-muted px-1 rounded">ENTRY</code> and{" "}
                    <code className="bg-muted px-1 rounded">EXIT</code> nodes
                  </li>
                  <li>Sequential edges connecting nodes in execution order</li>
                  <li>
                    A baseline graph structure that will be enhanced in the next
                    stage
                  </li>
                </ul>
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    This stage creates the foundation for control flow analysis,
                    establishing the basic structure of how code executes.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Stage 4: CFG Construction */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500 text-white">
                    <GitBranch className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">
                      Stage 4: CFG Construction
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      Enhanced Control Flow Graph
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-foreground mb-4">
                  The CFG builder enhances the graph with proper control flow
                  patterns:
                </p>
                <ul className="space-y-2 ml-6 list-disc text-base text-foreground">
                  <li>
                    <strong>Conditionals:</strong> Branch edges for true/false
                    paths
                  </li>
                  <li>
                    <strong>Loops:</strong> Forward edges (entry) and back edges
                    (iteration)
                  </li>
                  <li>
                    <strong>Recursion:</strong> Detected from function
                    call/define pairs
                  </li>
                </ul>
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">
                    <strong>CFG Analysis Utilities:</strong>
                  </p>
                  <ul className="space-y-1 ml-4 list-disc text-sm text-muted-foreground">
                    <li>Count loops and branches</li>
                    <li>Detect recursion patterns</li>
                    <li>Identify nested structures</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Stage 5: Bounds Analysis */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500 text-white">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">
                      Stage 5: Bounds Analysis
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      Heuristic Loop and Recursion Detection
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-foreground mb-4">
                  The bounds analyzer scans the raw source code (not just the
                  AST) to detect patterns that affect complexity:
                </p>
                <ul className="space-y-2 ml-6 list-disc text-base text-foreground">
                  <li>
                    <strong>Loop Detection:</strong> Identifies loops and
                    measures nesting depth
                  </li>
                  <li>
                    <strong>Recursion Detection:</strong> Finds recursive
                    function calls by matching function names
                  </li>
                  <li>
                    <strong>Divide-and-Conquer Hints:</strong> Recognizes
                    patterns like binary division, partitioning
                  </li>
                  <li>
                    <strong>Pattern Recognition:</strong> Detects binary search
                    markers (left/right/mid variables)
                  </li>
                </ul>
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    Returns a{" "}
                    <code className="bg-background px-1 rounded">
                      BoundsAnalysis
                    </code>{" "}
                    object containing loop information, recursion patterns, and
                    maximum loop depth.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Stage 6: Complexity Evaluation */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500 text-white">
                    <Code2 className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">
                      Stage 6: Complexity Evaluation
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      Final Complexity Classification
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-foreground mb-4">
                  The evaluator combines all previous analysis to determine the
                  final Big-O complexity class:
                </p>
                <ul className="space-y-2 ml-6 list-disc text-base text-foreground">
                  <li>
                    <strong>Native Method Recognition:</strong> Identifies
                    library calls with known complexity (e.g.,{" "}
                    <code className="bg-muted px-1 rounded">.sort()</code>,{" "}
                    <code className="bg-muted px-1 rounded">sorted()</code>,{" "}
                    <code className="bg-muted px-1 rounded">
                      Collections.sort()
                    </code>
                    )
                  </li>
                  <li>
                    <strong>Pattern Matching:</strong> Recognizes common
                    algorithms (binary search, merge sort, etc.)
                  </li>
                  <li>
                    <strong>Recursion Analysis:</strong> Detects factorial
                    (O(n!)) and exponential (O(2ⁿ)) patterns
                  </li>
                  <li>
                    <strong>Loop Nesting:</strong> Uses depth to distinguish
                    O(n), O(n²), O(n log n)
                  </li>
                  <li>
                    <strong>Divide-and-Conquer:</strong> Identifies algorithms
                    that split problems in half
                  </li>
                </ul>
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">
                    <strong>Output:</strong> A single worst-case complexity
                    class from:
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge>O(1)</Badge>
                    <Badge>O(log n)</Badge>
                    <Badge>O(n)</Badge>
                    <Badge>O(n log n)</Badge>
                    <Badge>O(n²)</Badge>
                    <Badge>O(2ⁿ)</Badge>
                    <Badge>O(n!)</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Pattern Recognition */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            Pattern Recognition
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p>
              The analyzer recognizes common algorithmic patterns through a
              combination of structural analysis and heuristic matching:
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Native Methods</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">
                    Recognizes standard library methods with known complexity:
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground ml-4 list-disc">
                    <li>
                      JavaScript:{" "}
                      <code className="bg-muted px-1 rounded">.sort()</code>,{" "}
                      <code className="bg-muted px-1 rounded">.map()</code>,{" "}
                      <code className="bg-muted px-1 rounded">.filter()</code>
                    </li>
                    <li>
                      Python:{" "}
                      <code className="bg-muted px-1 rounded">sorted()</code>,{" "}
                      <code className="bg-muted px-1 rounded">heapq</code>,{" "}
                      <code className="bg-muted px-1 rounded">bisect</code>
                    </li>
                    <li>
                      Java:{" "}
                      <code className="bg-muted px-1 rounded">
                        Collections.sort()
                      </code>
                      ,{" "}
                      <code className="bg-muted px-1 rounded">
                        Arrays.sort()
                      </code>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Algorithm Patterns</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">
                    Detects common algorithm implementations:
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground ml-4 list-disc">
                    <li>Binary search (left/right/mid variables)</li>
                    <li>Merge sort (divide and conquer)</li>
                    <li>Quick sort (partitioning patterns)</li>
                    <li>Nested loops (quadratic complexity)</li>
                    <li>Recursive backtracking</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Example Walkthrough */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            Example Walkthrough: Binary Search
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p>
              Let's trace how the analyzer processes a binary search
              implementation:
            </p>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Input Code</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm font-mono">
                  {`function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`}
                </pre>
              </CardContent>
            </Card>

            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm flex-shrink-0">
                  1
                </div>
                <div>
                  <p className="font-semibold">Parsing</p>
                  <p className="text-sm text-muted-foreground">
                    Identifies: function declaration, while loop, conditionals
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm flex-shrink-0">
                  2
                </div>
                <div>
                  <p className="font-semibold">Normalization</p>
                  <p className="text-sm text-muted-foreground">
                    Converts to IR: FUNCTION_DEF, LOOP, CONDITIONAL nodes
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm flex-shrink-0">
                  3
                </div>
                <div>
                  <p className="font-semibold">CFG Building</p>
                  <p className="text-sm text-muted-foreground">
                    Creates graph with loop back edge
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm flex-shrink-0">
                  4
                </div>
                <div>
                  <p className="font-semibold">Bounds Analysis</p>
                  <p className="text-sm text-muted-foreground">
                    Detects single loop, recognizes binary search markers
                    (left/right/mid)
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm flex-shrink-0">
                  5
                </div>
                <div>
                  <p className="font-semibold">Evaluation</p>
                  <p className="text-sm text-muted-foreground">
                    Maps to <strong>O(log n)</strong> based on binary division
                    pattern
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Limitations and Design Decisions */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            Limitations and Design Decisions
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  Heuristic-Based Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The analyzer uses heuristic patterns rather than formal
                  verification. This means it prioritizes speed and pedagogical
                  clarity over exhaustive correctness. Results are best-effort
                  worst-case estimates.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  What It Doesn't Analyze
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 ml-6 list-disc text-sm text-muted-foreground">
                  <li>
                    <strong>Space Complexity:</strong> Only time complexity is
                    analyzed, not memory usage
                  </li>
                  <li>
                    <strong>Metaprogramming:</strong> Dynamic code generation,
                    eval(), or reflection may not be fully understood
                  </li>
                  <li>
                    <strong>External Dependencies:</strong> Code that heavily
                    relies on external libraries may have incomplete analysis
                  </li>
                  <li>
                    <strong>Edge Cases:</strong> Highly optimized or unusual
                    implementations may not match expected patterns
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Design Philosophy</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  The analyzer is designed for:
                </p>
                <ul className="space-y-1 ml-6 list-disc text-sm text-muted-foreground">
                  <li>Fast, instant feedback</li>
                  <li>Educational purposes and learning</li>
                  <li>Common algorithm patterns</li>
                  <li>Interview preparation</li>
                </ul>
                <p className="text-sm text-muted-foreground mt-3">
                  It's not designed for production code verification or formal
                  program analysis.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Architecture Overview */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            Architecture Overview
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p>
              The Big-O Analyzer follows a modular architecture where each stage
              is independent and can be extended or improved without affecting
              others:
            </p>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Modular Design</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <strong className="text-foreground">Parsers:</strong>{" "}
                    Language-specific, easily extensible
                  </div>
                  <div>
                    <strong className="text-foreground">Normalizer:</strong>{" "}
                    Language-agnostic IR conversion
                  </div>
                  <div>
                    <strong className="text-foreground">CFG Builder:</strong>{" "}
                    Graph construction and analysis
                  </div>
                  <div>
                    <strong className="text-foreground">
                      Bounds Analyzer:
                    </strong>{" "}
                    Pattern detection and heuristics
                  </div>
                  <div>
                    <strong className="text-foreground">Evaluator:</strong>{" "}
                    Complexity classification logic
                  </div>
                </div>
              </CardContent>
            </Card>
            <p>
              This architecture makes it straightforward to add support for new
              languages or improve analysis accuracy in specific areas.
            </p>
          </div>
        </section>

        {/* Next Steps */}
        <section className="mb-12 rounded-lg border border-border bg-muted/30 p-6">
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Want to Learn More?
          </h2>
          <p className="mb-4 text-base leading-relaxed text-muted-foreground">
            Now that you understand how the analyzer works, try it out with your
            own code or explore the complexity types reference to deepen your
            understanding of Big-O notation.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="outline">
              <Link href="/big-o-analyzer">Try the Analyzer</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/complexity-types">View Complexity Types</Link>
            </Button>
            <Button asChild className="!text-white">
              <Link href="/user-guide">
                Continue to User Guide
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/20">
        <div className="mx-auto max-w-4xl px-6 py-8 sm:px-8 lg:px-12">
          <p className="text-center text-sm text-muted-foreground">
            For more information, check out the{" "}
            <Link href="/faq" className="text-primary hover:underline">
              FAQ
            </Link>{" "}
            or{" "}
            <Link href="/user-guide" className="text-primary hover:underline">
              User Guide
            </Link>
            .
          </p>
        </div>
      </footer>
    </article>
  );
}
