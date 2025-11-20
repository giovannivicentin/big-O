"use client";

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
import { useTranslation } from "@/hooks/use-translation";

export default function HowItWorks() {
  const { t } = useTranslation();

  const footerText = t("howItWorks.footerText", {
    faq: t("howItWorks.faqLink"),
    userGuide: t("howItWorks.userGuideLink"),
  });

  return (
    <article className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-zinc-50 dark:bg-card animate-fade-down animate-once animate-duration-700 animate-ease-out">
        <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl animate-fade-up animate-once animate-duration-500 animate-delay-100">
            {t("howItWorks.title")}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed animate-fade-up animate-once animate-duration-500 animate-delay-200">
            {t("howItWorks.subtitle")}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12 space-y-12">
        {/* Overview */}
        <section className="mb-12 animate-fade-up animate-once animate-duration-500 animate-delay-300">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            {t("howItWorks.overview.title")}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p className="animate-fade-right animate-once animate-duration-500 animate-delay-[400ms]">
              {t("howItWorks.overview.description1")}
            </p>
            <p className="animate-fade-right animate-once animate-duration-500 animate-delay-500">
              {t("howItWorks.overview.description2")}
            </p>
          </div>
        </section>

        {/* Analysis Pipeline */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-semibold text-foreground animate-fade-up animate-once animate-duration-500">
            {t("howItWorks.pipeline.title")}
          </h2>
          <div className="space-y-6">
            {/* Stage 1: Parsing */}
            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-100">
              <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500 text-white">
                      <FileCode className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">
                        Stage 1: Parsing
                      </CardTitle>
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
                      Strips comments and string literals to avoid false
                      positives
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
                      for portability and speed. The parser focuses on
                      structural elements that affect complexity, not full
                      language semantics.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Stage 2: Normalization */}
            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-200">
              <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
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
                    The normalization stage transforms language-specific AST
                    nodes into a language-agnostic Intermediate Representation
                    (IR). This allows the rest of the pipeline to work uniformly
                    across all supported languages.
                  </p>
                  <ul className="space-y-2 ml-6 list-disc text-base text-foreground">
                    <li>
                      Maps language-specific constructs to generic IR node types
                    </li>
                    <li>
                      IR node types include:{" "}
                      <code className="bg-muted px-1 rounded">
                        FUNCTION_DEF
                      </code>
                      , <code className="bg-muted px-1 rounded">LOOP</code>,{" "}
                      <code className="bg-muted px-1 rounded">CONDITIONAL</code>
                      , <code className="bg-muted px-1 rounded">CALL</code>,{" "}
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
            </div>

            {/* Stage 3: IR Building */}
            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-300">
              <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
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
                    from the IR nodes. This graph represents the program&apos;s
                    structure with:
                  </p>
                  <ul className="space-y-2 ml-6 list-disc text-base text-foreground">
                    <li>
                      Synthetic{" "}
                      <code className="bg-muted px-1 rounded">ENTRY</code> and{" "}
                      <code className="bg-muted px-1 rounded">EXIT</code> nodes
                    </li>
                    <li>
                      Sequential edges connecting nodes in execution order
                    </li>
                    <li>
                      A baseline graph structure that will be enhanced in the
                      next stage
                    </li>
                  </ul>
                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      This stage creates the foundation for control flow
                      analysis, establishing the basic structure of how code
                      executes.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Stage 4: CFG Construction */}
            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-[400ms]">
              <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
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
                      <strong>Loops:</strong> Forward edges (entry) and back
                      edges (iteration)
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
            </div>

            {/* Stage 5: Bounds Analysis */}
            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-500">
              <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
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
                      <strong>Pattern Recognition:</strong> Detects binary
                      search markers (left/right/mid variables)
                    </li>
                  </ul>
                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      Returns a{" "}
                      <code className="bg-background px-1 rounded">
                        BoundsAnalysis
                      </code>{" "}
                      object containing loop information, recursion patterns,
                      and maximum loop depth.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Stage 6: Complexity Evaluation */}
            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-[600ms]">
              <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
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
                    The evaluator combines all previous analysis to determine
                    the final Big-O complexity class:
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
                      <Badge className="dark:text-zinc-900">O(1)</Badge>
                      <Badge className="dark:text-zinc-900">O(log n)</Badge>
                      <Badge className="dark:text-zinc-900">O(n)</Badge>
                      <Badge className="dark:text-zinc-900">O(n log n)</Badge>
                      <Badge className="dark:text-zinc-900">O(n²)</Badge>
                      <Badge className="dark:text-zinc-900">O(2ⁿ)</Badge>
                      <Badge className="dark:text-zinc-900">O(n!)</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Pattern Recognition */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground animate-fade-up animate-once animate-duration-500">
            Pattern Recognition
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p className="animate-fade-right animate-once animate-duration-500 animate-delay-100">
              The analyzer recognizes common algorithmic patterns through a
              combination of structural analysis and heuristic matching:
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-200">
                <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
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
              </div>

              <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-300">
                <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      Algorithm Patterns
                    </CardTitle>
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
          </div>
        </section>

        {/* Example Walkthrough */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground animate-fade-up animate-once animate-duration-500">
            Example Walkthrough: Binary Search
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p className="animate-fade-right animate-once animate-duration-500 animate-delay-100">
              Let&apos;s trace how the analyzer processes a binary search
              implementation:
            </p>
            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-200">
              <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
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
            </div>

            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((step) => {
                const titles = [
                  "Parsing",
                  "Normalization",
                  "CFG Building",
                  "Bounds Analysis",
                  "Evaluation",
                ];
                const descriptions = [
                  "Identifies: function declaration, while loop, conditionals",
                  "Converts to IR: FUNCTION_DEF, LOOP, CONDITIONAL nodes",
                  "Creates graph with loop back edge",
                  "Detects single loop, recognizes binary search markers (left/right/mid)",
                  "Maps to O(log n) based on binary division pattern",
                ];
                return (
                  <div
                    key={step}
                    className="flex gap-3 items-start animate-fade-left animate-once animate-duration-500"
                    style={{ animationDelay: `${300 + step * 100}ms` }}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary dark:text-zinc-900 font-bold text-sm flex-shrink-0">
                      {step}
                    </div>
                    <div>
                      <p className="font-semibold">{titles[step - 1]}</p>
                      <p className="text-sm text-muted-foreground">
                        {descriptions[step - 1]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Limitations and Design Decisions */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground animate-fade-up animate-once animate-duration-500">
            Limitations and Design Decisions
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-100">
              <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <CardTitle className="text-lg">
                    Heuristic-Based Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    The analyzer uses heuristic patterns rather than formal
                    verification. This means it prioritizes speed and
                    pedagogical clarity over exhaustive correctness. Results are
                    best-effort worst-case estimates.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-200">
              <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <CardTitle className="text-lg">
                    Pattern-Based Recognition
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Common algorithms are detected through naming conventions
                    and structural patterns. Non-standard implementations may
                    not be recognized correctly.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-300">
              <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <CardTitle className="text-lg">
                    Simple Parsing Strategy
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    The parsers use regex and keyword matching rather than full
                    language parsers. This makes the system portable and fast,
                    but may miss edge cases in complex code.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Next Steps */}
        <section className="mb-12 rounded-lg border border-border bg-muted/40 p-6 animate-fade-up animate-once animate-duration-700 animate-delay-500">
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Ready to Try It?
          </h2>
          <p className="mb-4 text-base leading-relaxed text-muted-foreground">
            Now that you understand how the analyzer works, try it out with your
            own code and see the complexity analysis in action.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="outline">
              <Link href="/big-o-analyzer">Open Analyzer</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/complexity-types">View Complexity Types</Link>
            </Button>
            <Button asChild className="text-white">
              <Link href="/getting-started">
                Getting Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/20 animate-fade-up animate-once animate-duration-500 animate-delay-700">
        <div className="mx-auto max-w-4xl px-6 py-8 sm:px-8 lg:px-12 space-y-2">
          <p className="text-center text-sm text-muted-foreground">
            {footerText}
          </p>
          <p className="text-center text-xs text-muted-foreground space-x-3">
            <Link href="/faq" className="text-primary hover:underline">
              {t("howItWorks.faqLink")}
            </Link>
            <span>•</span>
            <Link href="/user-guide" className="text-primary hover:underline">
              {t("howItWorks.userGuideLink")}
            </Link>
          </p>
        </div>
      </footer>
    </article>
  );
}
