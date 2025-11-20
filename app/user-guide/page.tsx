"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  BookOpen,
  Code,
  Languages,
  Palette,
  Play,
  FileText,
  Lightbulb,
  AlertCircle,
  CheckCircle2,
  Settings,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";

export default function UserGuide() {
  const { t, tArray } = useTranslation();

  // Safely get feature arrays (avoid "Object is possibly undefined")
  const jsFeatures =
    (tArray("userGuide.languageSelection.javascript.features") as string[]) ??
    [];
  const pythonFeatures =
    (tArray("userGuide.languageSelection.python.features") as string[]) ?? [];
  const javaFeatures =
    (tArray("userGuide.languageSelection.java.features") as string[]) ?? [];

  // Footer text: string interpolations only (avoid JSX in t())
  const footerText = t("userGuide.footerText", {
    faq: t("userGuide.faqLink"),
    contact: t("userGuide.contactLink"),
  });

  return (
    <article className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-zinc-50 dark:bg-card animate-fade-down animate-once animate-duration-700 animate-ease-out">
        <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl animate-fade-up animate-once animate-duration-500 animate-delay-100">
            {t("userGuide.title")}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed animate-fade-up animate-once animate-duration-500 animate-delay-200">
            {t("userGuide.subtitle")}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
        {/* Table of Contents */}
        <section className="mb-12 animate-fade-up animate-once animate-duration-500 animate-delay-300">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            {t("userGuide.tableOfContents")}
          </h2>
          <Card className="hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ease-out">
            <CardContent className="pt-6">
              <nav className="space-y-2">
                <Link
                  href="#interface-overview"
                  className="block text-primary hover:underline"
                >
                  1. Interface Overview
                </Link>
                <Link
                  href="#editor-features"
                  className="block text-primary hover:underline"
                >
                  2. Editor Features
                </Link>
                <Link
                  href="#language-selection"
                  className="block text-primary hover:underline"
                >
                  3. Language Selection
                </Link>
                <Link
                  href="#theme-customization"
                  className="block text-primary hover:underline"
                >
                  4. Theme Customization
                </Link>
                <Link
                  href="#running-analysis"
                  className="block text-primary hover:underline"
                >
                  5. Running Analysis
                </Link>
                <Link
                  href="#understanding-results"
                  className="block text-primary hover:underline"
                >
                  6. Understanding Results
                </Link>
                <Link
                  href="#common-scenarios"
                  className="block text-primary hover:underline"
                >
                  7. Common Scenarios
                </Link>
                <Link
                  href="#troubleshooting"
                  className="block text-primary hover:underline"
                >
                  8. Troubleshooting
                </Link>
                <Link
                  href="#best-practices"
                  className="block text-primary hover:underline"
                >
                  9. Best Practices
                </Link>
              </nav>
            </CardContent>
          </Card>
        </section>

        {/* Interface Overview */}
        <section
          id="interface-overview"
          className="mb-12 scroll-mt-8 animate-fade-up animate-once animate-duration-500 animate-delay-[400ms]"
        >
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            {t("userGuide.interfaceOverview.title")}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p>{t("userGuide.interfaceOverview.description")}</p>
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out animate-fade-up animate-once animate-duration-500 animate-delay-100">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Code className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">
                      {t("userGuide.interfaceOverview.codeEditor.title")}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {t("userGuide.interfaceOverview.codeEditor.description")}
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out animate-fade-up animate-once animate-duration-500 animate-delay-200">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">
                      {t("userGuide.interfaceOverview.controlPanel.title")}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {t("userGuide.interfaceOverview.controlPanel.description")}
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out animate-fade-up animate-once animate-duration-500 animate-delay-300">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">
                      {t("userGuide.interfaceOverview.resultsPanel.title")}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {t("userGuide.interfaceOverview.resultsPanel.description")}
                  </p>
                </CardContent>
              </Card>
            </div>
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">
                {t("userGuide.interfaceOverview.tip")}
              </p>
            </div>
          </div>
        </section>

        {/* Editor Features */}
        <section
          id="editor-features"
          className="mb-12 scroll-mt-8 animate-fade-up animate-once animate-duration-500"
        >
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            {t("userGuide.editorFeatures.title")}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p>{t("userGuide.editorFeatures.description")}</p>
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code className="h-5 w-5" />
                    {t("userGuide.editorFeatures.syntaxHighlighting.title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {t(
                      "userGuide.editorFeatures.syntaxHighlighting.description"
                    )}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code className="h-5 w-5" />
                    {t("userGuide.editorFeatures.intelliSense.title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {t("userGuide.editorFeatures.intelliSense.description")}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <AlertCircle className="h-5 w-5" />
                    {t("userGuide.editorFeatures.realTimeValidation.title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {t(
                      "userGuide.editorFeatures.realTimeValidation.description"
                    )}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code className="h-5 w-5" />
                    {t("userGuide.editorFeatures.keyboardShortcuts.title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center justify-between">
                      <span>
                        {t(
                          "userGuide.editorFeatures.keyboardShortcuts.formatDocument"
                        )}
                      </span>
                      <kbd className="bg-muted px-2 py-1 rounded text-xs">
                        Shift+Alt+F
                      </kbd>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>
                        {t("userGuide.editorFeatures.keyboardShortcuts.find")}
                      </span>
                      <kbd className="bg-muted px-2 py-1 rounded text-xs">
                        Ctrl+F
                      </kbd>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>
                        {t(
                          "userGuide.editorFeatures.keyboardShortcuts.replace"
                        )}
                      </span>
                      <kbd className="bg-muted px-2 py-1 rounded text-xs">
                        Ctrl+H
                      </kbd>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>
                        {t(
                          "userGuide.editorFeatures.keyboardShortcuts.goToLine"
                        )}
                      </span>
                      <kbd className="bg-muted px-2 py-1 rounded text-xs">
                        Ctrl+G
                      </kbd>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>
                        {t(
                          "userGuide.editorFeatures.keyboardShortcuts.toggleComment"
                        )}
                      </span>
                      <kbd className="bg-muted px-2 py-1 rounded text-xs">
                        Ctrl+/
                      </kbd>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Language Selection */}
        <section
          id="language-selection"
          className="mb-12 scroll-mt-8 animate-fade-up animate-once animate-duration-500"
        >
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            {t("userGuide.languageSelection.title")}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p>{t("userGuide.languageSelection.description")}</p>
            <div className="grid gap-4 md:grid-cols-3">
              {/* JavaScript */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Languages className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">
                      {t("userGuide.languageSelection.javascript.title")}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    {t("userGuide.languageSelection.javascript.description")}
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground ml-4 list-disc">
                    {jsFeatures.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Python */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Languages className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">
                      {t("userGuide.languageSelection.python.title")}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    {t("userGuide.languageSelection.python.description")}
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground ml-4 list-disc">
                    {pythonFeatures.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Java */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Languages className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">
                      {t("userGuide.languageSelection.java.title")}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    {t("userGuide.languageSelection.java.description")}
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground ml-4 list-disc">
                    {javaFeatures.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 p-4 rounded-lg">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                {t("userGuide.languageSelection.warning")}
              </p>
            </div>
          </div>
        </section>

        {/* Theme Customization */}
        <section
          id="theme-customization"
          className="mb-12 scroll-mt-8 animate-fade-up animate-once animate-duration-500"
        >
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            {t("userGuide.themeCustomization.title")}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p>{t("userGuide.themeCustomization.description")}</p>
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Palette className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">
                      {t("userGuide.themeCustomization.defaultDark.title")}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {t("userGuide.themeCustomization.defaultDark.description")}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Palette className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">
                      {t("userGuide.themeCustomization.defaultLight.title")}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {t("userGuide.themeCustomization.defaultLight.description")}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Palette className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">
                      {t("userGuide.themeCustomization.highContrast.title")}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {t("userGuide.themeCustomization.highContrast.description")}
                  </p>
                </CardContent>
              </Card>
            </div>
            <p className="text-sm text-muted-foreground">
              {t("userGuide.themeCustomization.note")}
            </p>
          </div>
        </section>

        {/* Running Analysis */}
        <section
          id="running-analysis"
          className="mb-12 scroll-mt-8 animate-fade-up animate-once animate-duration-500"
        >
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            {t("userGuide.runningAnalysis.title")}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Play className="h-5 w-5" />
                  Analyze Button
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Click the "Analyze" button in the control panel to start the
                  analysis. The button will be disabled if:
                </p>
                <ul className="space-y-2 ml-6 list-disc text-sm text-muted-foreground">
                  <li>There are syntax errors in your code</li>
                  <li>Analysis is already in progress</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  Analysis Process
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  During analysis, you'll see a loading spinner. The process
                  typically completes in milliseconds and involves:
                </p>
                <ol className="space-y-2 ml-6 list-decimal text-sm text-muted-foreground">
                  <li>Parsing your code into an Abstract Syntax Tree</li>
                  <li>Normalizing to an Intermediate Representation</li>
                  <li>Building a Control Flow Graph</li>
                  <li>Analyzing loops and recursion patterns</li>
                  <li>Evaluating complexity and generating results</li>
                </ol>
              </CardContent>
            </Card>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                <strong>Note:</strong> Analysis is performed entirely in your
                browser. No code is sent to any server, ensuring your code
                remains private and secure.
              </p>
            </div>
          </div>
        </section>

        {/* Understanding Results */}
        <section
          id="understanding-results"
          className="mb-12 scroll-mt-8 animate-fade-up animate-once animate-duration-500"
        >
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            6. Understanding Results
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p>
              After analysis completes, the results panel displays three key
              sections:
            </p>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Worst-Case Complexity</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  This is the Big-O notation representing the worst-case time
                  complexity of your algorithm. The badge is color-coded:
                </p>
                <div className="grid gap-2 grid-cols-2 md:grid-cols-4">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span className="text-xs">O(1), O(log n)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                    <span className="text-xs">O(n)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-orange-500 rounded"></div>
                    <span className="text-xs">O(n log n), O(n²)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-500 rounded"></div>
                    <span className="text-xs">O(2ⁿ), O(n!)</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Explanation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  A human-readable description explaining why your code has that
                  particular complexity. This helps you understand the factors
                  contributing to the complexity classification.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  Optimization Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Actionable recommendations to improve your algorithm's
                  performance. Suggestions may include:
                </p>
                <ul className="space-y-1 ml-4 list-disc text-sm text-muted-foreground">
                  <li>Using more efficient data structures</li>
                  <li>Reducing nested loops</li>
                  <li>Applying divide-and-conquer techniques</li>
                  <li>Leveraging built-in optimized methods</li>
                  <li>Eliminating redundant operations</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Complexity Reference</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  A visual reference showing all complexity classes from best
                  (O(1)) to worst (O(n!)). This helps you understand where your
                  algorithm stands relative to other complexity classes.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Common Scenarios */}
        <section
          id="common-scenarios"
          className="mb-12 scroll-mt-8 animate-fade-up animate-once animate-duration-500"
        >
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            7. Common Scenarios
          </h2>
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  Analyzing a Single Function
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  For best results, provide a complete function definition.
                  Include:
                </p>
                <ul className="space-y-1 ml-4 list-disc text-sm text-muted-foreground">
                  <li>Function signature with parameters</li>
                  <li>Complete function body</li>
                  <li>Return statements</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  Analyzing Multiple Functions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  You can analyze multiple functions in one go. The analyzer
                  will evaluate the overall complexity, typically focusing on
                  the most complex operation or the main function's complexity.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  Analyzing Classes (Java)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  When analyzing Java classes, include the class definition and
                  the methods you want analyzed. The analyzer will focus on the
                  method implementations rather than class structure.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  Analyzing Recursive Functions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Recursive functions are automatically detected. Make sure the
                  function name matches in both the definition and recursive
                  calls. The analyzer will identify patterns like factorial
                  (O(n!)) or exponential (O(2ⁿ)) recursion.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Troubleshooting */}
        <section
          id="troubleshooting"
          className="mb-12 scroll-mt-8 animate-fade-up animate-once animate-duration-500"
        >
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            8. Troubleshooting
          </h2>
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                  Analysis Button is Disabled
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  <strong>Possible causes:</strong>
                </p>
                <ul className="space-y-1 ml-4 list-disc text-sm text-muted-foreground">
                  <li>
                    Syntax errors in your code - check the error count in the
                    editor header
                  </li>
                  <li>Analysis is already running - wait for it to complete</li>
                  <li>Empty code - write some code before analyzing</li>
                </ul>
                <p className="text-sm text-muted-foreground mt-3">
                  <strong>Solution:</strong> Fix all syntax errors and ensure
                  your code is valid for the selected language.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                  Unexpected Complexity Result
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  <strong>Possible causes:</strong>
                </p>
                <ul className="space-y-1 ml-4 list-disc text-sm text-muted-foreground">
                  <li>Complex metaprogramming or dynamic code</li>
                  <li>Highly abstracted code patterns</li>
                  <li>Edge cases not covered by heuristics</li>
                  <li>Code structure that doesn't match common patterns</li>
                </ul>
                <p className="text-sm text-muted-foreground mt-3">
                  <strong>Solution:</strong> Simplify your code structure, use
                  more explicit patterns, or manually verify the complexity. The
                  analyzer provides best-effort estimates.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                  Syntax Errors Not Showing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  <strong>Possible causes:</strong>
                </p>
                <ul className="space-y-1 ml-4 list-disc text-sm text-muted-foreground">
                  <li>JavaScript errors are shown by Monaco editor</li>
                  <li>
                    Python/Java use custom validators - errors may appear after
                    typing
                  </li>
                  <li>Some syntax issues may not be caught immediately</li>
                </ul>
                <p className="text-sm text-muted-foreground mt-3">
                  <strong>Solution:</strong> Wait a moment after typing, or try
                  clicking the Analyze button - it will show if there are
                  blocking errors.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                  Analysis Takes Too Long
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Analysis should complete in milliseconds. If it takes longer,
                  try:
                </p>
                <ul className="space-y-1 ml-4 list-disc text-sm text-muted-foreground mt-2">
                  <li>Reducing the code size</li>
                  <li>Simplifying complex nested structures</li>
                  <li>Refreshing the page if it seems stuck</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Best Practices */}
        <section
          id="best-practices"
          className="mb-12 scroll-mt-8 animate-fade-up animate-once animate-duration-500"
        >
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            9. Best Practices
          </h2>
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  Write Complete, Runnable Code
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Provide complete function definitions rather than code
                  snippets. Include all necessary parameters, return statements,
                  and control structures. This helps the analyzer understand the
                  full context.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  Use Descriptive Variable Names
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  While not required, using meaningful variable names helps the
                  analyzer recognize common algorithm patterns. For example,
                  using <code className="bg-muted px-1 rounded">left</code>,{" "}
                  <code className="bg-muted px-1 rounded">right</code>, and{" "}
                  <code className="bg-muted px-1 rounded">mid</code> helps
                  identify binary search.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  Focus on Core Algorithm Logic
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Include the main algorithmic logic but you don't need helper
                  functions, imports, or class definitions unless they're
                  essential to the complexity. The analyzer focuses on the
                  operations that affect time complexity.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  Verify Results Manually
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  While the analyzer is accurate for common patterns, always
                  verify results manually for complex or unusual code. Use the
                  explanation and suggestions as guidance, but apply your own
                  judgment.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  Use for Learning and Practice
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The analyzer is excellent for learning, interview preparation,
                  and understanding algorithm complexity. For production code,
                  consider using formal verification tools or runtime profiling
                  for more precise analysis.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Additional Resources */}
        <section className="mb-12 rounded-lg border border-border bg-muted/30 p-6 animate-fade-up animate-once animate-duration-700">
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            {t("userGuide.additionalResources.title")}
          </h2>
          <p className="mb-4 text-base leading-relaxed text-muted-foreground">
            {t("userGuide.additionalResources.description")}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="outline">
              <Link href="/getting-started">
                <BookOpen className="mr-2 h-4 w-4" />
                {t("userGuide.additionalResources.gettingStarted")}
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/how-it-works">
                <Lightbulb className="mr-2 h-4 w-4" />
                {t("userGuide.additionalResources.howItWorks")}
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/complexity-types">
                <FileText className="mr-2 h-4 w-4" />
                {t("userGuide.additionalResources.complexityTypes")}
              </Link>
            </Button>
            <Button asChild className="text-white">
              <Link href="/complexity-types">
                {t("userGuide.additionalResources.continue")}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/20 animate-fade-up animate-once animate-duration-500">
        <div className="mx-auto max-w-4xl px-6 py-8 sm:px-8 lg:px-12 space-y-2">
          {/* Interpolated text (strings only) */}
          <p className="text-center text-sm text-muted-foreground">
            {footerText}
          </p>

          {/* Actual links rendered as JSX */}
          <p className="text-center text-xs text-muted-foreground space-x-3">
            <Link href="/faq" className="text-primary hover:underline">
              {t("userGuide.faqLink")}
            </Link>
            <span>•</span>
            <Link href="/contact" className="text-primary hover:underline">
              {t("userGuide.contactLink")}
            </Link>
          </p>
        </div>
      </footer>
    </article>
  );
}
