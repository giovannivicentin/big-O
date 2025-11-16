import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  ArrowRight,
  Code,
  Languages,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export default function GettingStarted() {
  return (
    <article className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Getting Started with Big-O Analyzer
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Learn how to use the Big-O Analyzer to understand the time
            complexity of your algorithms. Get started in minutes with our
            step-by-step guide.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
        {/* Quick Start */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            Quick Start
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p>
              The Big-O Analyzer is a powerful tool that automatically analyzes
              your source code and determines its time complexity. Whether
              you're learning algorithms, preparing for technical interviews, or
              optimizing your code, this tool provides instant feedback.
            </p>
            <div className="flex gap-4 mt-6">
              <Button asChild size="lg">
                <Link href="/big-o-analyzer">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Try the Analyzer
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/how-it-works">
                  Learn How It Works
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Step-by-Step Guide */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-semibold text-foreground">
            Step-by-Step Guide
          </h2>
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    1
                  </div>
                  <CardTitle>Select Your Language</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-foreground mb-4">
                  Choose from one of the supported programming languages:
                  JavaScript, Python, or Java. The analyzer will adapt its
                  parsing and analysis based on your selection.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">JavaScript</Badge>
                  <Badge variant="secondary">Python</Badge>
                  <Badge variant="secondary">Java</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    2
                  </div>
                  <CardTitle>Write or Paste Your Code</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-foreground mb-4">
                  Use the Monaco editor (the same editor used in VS Code) to
                  write or paste your algorithm. The editor provides syntax
                  highlighting, IntelliSense, and real-time syntax validation.
                </p>
                <div className="bg-muted p-4 rounded-lg font-mono text-sm">
                  <code className="text-foreground">
                    {`function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  // ... your code here
}`}
                  </code>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    3
                  </div>
                  <CardTitle>Fix Any Syntax Errors</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-foreground mb-4">
                  The analyzer validates your code syntax in real-time. If there
                  are any errors, they'll be highlighted in the editor. Fix all
                  syntax errors before proceeding to analysis.
                </p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>Syntax validation ensures accurate analysis</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    4
                  </div>
                  <CardTitle>Click Analyze</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-foreground mb-4">
                  Once your code is error-free, click the "Analyze" button. The
                  analyzer will process your code through multiple stages:
                  parsing, normalization, control flow analysis, and complexity
                  evaluation.
                </p>
                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <span className="text-foreground">
                      Analysis typically completes in milliseconds
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    5
                  </div>
                  <CardTitle>Review Your Results</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-foreground mb-4">
                  The analyzer displays three key pieces of information:
                </p>
                <ul className="space-y-3 ml-6 list-disc">
                  <li className="text-base text-foreground">
                    <strong>Worst-Case Complexity:</strong> The Big-O notation
                    (e.g., O(n log n))
                  </li>
                  <li className="text-base text-foreground">
                    <strong>Explanation:</strong> A human-readable description
                    of why your code has that complexity
                  </li>
                  <li className="text-base text-foreground">
                    <strong>Optimization Suggestions:</strong> Actionable
                    recommendations to improve performance
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Supported Languages */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            Supported Languages
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Languages className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">JavaScript</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Supports ES6+ features including arrow functions, async/await,
                  and modern syntax. Works with Node.js-style code.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Languages className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Python</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Supports Python 3.x syntax including list comprehensions,
                  generators, and standard library functions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Languages className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Java</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Supports Java 8+ features including lambda expressions,
                  streams, and standard Collections API.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Tips and Best Practices */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            Tips and Best Practices
          </h2>
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Code className="h-5 w-5" />
                  Write Complete Functions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-foreground">
                  For best results, provide complete, runnable functions rather
                  than code snippets. The analyzer works best with
                  well-structured code that includes function definitions,
                  loops, and control structures.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Code className="h-5 w-5" />
                  Use Meaningful Variable Names
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-foreground">
                  While not required, using descriptive variable names (like{" "}
                  <code className="bg-muted px-1 rounded">left</code>,{" "}
                  <code className="bg-muted px-1 rounded">right</code>,{" "}
                  <code className="bg-muted px-1 rounded">mid</code> for binary
                  search) helps the analyzer recognize common algorithm
                  patterns.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Code className="h-5 w-5" />
                  Focus on Core Logic
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-foreground">
                  The analyzer focuses on algorithmic complexity. Include the
                  main logic of your algorithm, but you don't need to include
                  helper functions, imports, or class definitions unless they're
                  essential to the complexity analysis.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Code className="h-5 w-5" />
                  Understand the Limitations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-foreground">
                  The analyzer uses heuristic-based analysis, not formal
                  verification. Results are best-effort worst-case estimates.
                  Complex metaprogramming, dynamic code generation, or highly
                  abstracted code may not be fully understood.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Example Use Cases */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            Example Use Cases
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Learning Algorithms</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Use the analyzer to verify your understanding of algorithm
                    complexity. Write implementations and check if your
                    complexity analysis matches the tool's results.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Interview Preparation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Practice analyzing code complexity before technical
                    interviews. Get instant feedback on your solutions and learn
                    optimization techniques.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Code Optimization</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Identify performance bottlenecks in your code. The analyzer
                    provides optimization suggestions to help you improve
                    algorithm efficiency.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Educational Tool</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Teachers and students can use this tool to explore different
                    algorithms and understand how code structure affects
                    performance.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Next Steps */}
        <section className="mb-12 rounded-lg border border-border bg-muted/30 p-6">
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Ready to Get Started?
          </h2>
          <p className="mb-4 text-base leading-relaxed text-muted-foreground">
            Now that you understand how to use the Big-O Analyzer, head over to
            the analyzer page and start analyzing your code. You can also
            explore the complexity types reference or learn more about how the
            analysis works under the hood.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="outline">
              <Link href="/big-o-analyzer">
                <Sparkles className="mr-2 h-4 w-4" />
                Open Analyzer
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/complexity-types">View Complexity Types</Link>
            </Button>
            <Button asChild className="!text-white">
              <Link href="/how-it-works">
                Continue to How It Works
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
            Need help? Check out the{" "}
            <Link href="/faq" className="text-primary hover:underline">
              FAQ
            </Link>{" "}
            or{" "}
            <Link href="/user-guide" className="text-primary hover:underline">
              User Guide
            </Link>{" "}
            for more information.
          </p>
        </div>
      </footer>
    </article>
  );
}
