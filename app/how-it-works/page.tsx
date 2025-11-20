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
import FloatingLines from "@/components/FloatingLines";

export default function HowItWorks() {
  const { t } = useTranslation();

  const footerText = t("howItWorks.footerText", {
    faq: t("howItWorks.faqLink"),
    userGuide: t("howItWorks.userGuideLink"),
  });

  const stepTitles = [
    t("howItWorks.exampleWalkthrough.step1.title"),
    t("howItWorks.exampleWalkthrough.step2.title"),
    t("howItWorks.exampleWalkthrough.step3.title"),
    t("howItWorks.exampleWalkthrough.step4.title"),
    t("howItWorks.exampleWalkthrough.step5.title"),
  ];

  const stepDescriptions = [
    t("howItWorks.exampleWalkthrough.step1.description"),
    t("howItWorks.exampleWalkthrough.step2.description"),
    t("howItWorks.exampleWalkthrough.step3.description"),
    t("howItWorks.exampleWalkthrough.step4.description"),
    t("howItWorks.exampleWalkthrough.step5.description"),
  ];

  return (
    <article className="min-h-screen bg-background">
      {/* Header */}
      <header className="relative border-b border-border bg-zinc-50 dark:bg-card animate-fade-down animate-once animate-duration-700 animate-ease-out overflow-hidden">
        <div className="absolute inset-0">
          <FloatingLines
            linesGradient={["#3b82f6", "#8b5cf6", "#06b6d4"]}
            enabledWaves={["middle", "bottom"]}
            lineCount={[4, 3]}
            lineDistance={[8, 6]}
            animationSpeed={0.5}
            interactive={false}
            parallax={false}
            mixBlendMode="screen"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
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
                        {t("howItWorks.pipeline.stage1.title")}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {t("howItWorks.pipeline.stage1.subtitle")}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-foreground mb-4">
                    {t("howItWorks.pipeline.stage1.description")}
                  </p>
                  <ul className="space-y-2 ml-6 list-disc text-base text-foreground">
                    <li>{t("howItWorks.pipeline.stage1.points.0")}</li>
                    <li>{t("howItWorks.pipeline.stage1.points.1")}</li>
                    <li>{t("howItWorks.pipeline.stage1.points.2")}</li>
                    <li>{t("howItWorks.pipeline.stage1.points.3")}</li>
                  </ul>
                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      {t("howItWorks.pipeline.stage1.note")}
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
                        {t("howItWorks.pipeline.stage2.title")}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {t("howItWorks.pipeline.stage2.subtitle")}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-foreground mb-4">
                    {t("howItWorks.pipeline.stage2.description")}
                  </p>
                  <ul className="space-y-2 ml-6 list-disc text-base text-foreground">
                    <li>{t("howItWorks.pipeline.stage2.points.0")}</li>
                    <li>{t("howItWorks.pipeline.stage2.points.1")}</li>
                    <li>{t("howItWorks.pipeline.stage2.points.2")}</li>
                    <li>{t("howItWorks.pipeline.stage2.points.3")}</li>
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
                        {t("howItWorks.pipeline.stage3.title")}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {t("howItWorks.pipeline.stage3.subtitle")}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-foreground mb-4">
                    {t("howItWorks.pipeline.stage3.description")}
                  </p>
                  <ul className="space-y-2 ml-6 list-disc text-base text-foreground">
                    <li>{t("howItWorks.pipeline.stage3.points.0")}</li>
                    <li>{t("howItWorks.pipeline.stage3.points.1")}</li>
                    <li>{t("howItWorks.pipeline.stage3.points.2")}</li>
                  </ul>
                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      {t("howItWorks.pipeline.stage3.note")}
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
                        {t("howItWorks.pipeline.stage4.title")}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {t("howItWorks.pipeline.stage4.subtitle")}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-foreground mb-4">
                    {t("howItWorks.pipeline.stage4.description")}
                  </p>
                  <ul className="space-y-2 ml-6 list-disc text-base text-foreground">
                    <li>{t("howItWorks.pipeline.stage4.points.0")}</li>
                    <li>{t("howItWorks.pipeline.stage4.points.1")}</li>
                    <li>{t("howItWorks.pipeline.stage4.points.2")}</li>
                  </ul>
                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">
                      {t("howItWorks.pipeline.stage4.utilities.title")}
                    </p>
                    <ul className="space-y-1 ml-4 list-disc text-sm text-muted-foreground">
                      <li>
                        {t("howItWorks.pipeline.stage4.utilities.items.0")}
                      </li>
                      <li>
                        {t("howItWorks.pipeline.stage4.utilities.items.1")}
                      </li>
                      <li>
                        {t("howItWorks.pipeline.stage4.utilities.items.2")}
                      </li>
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
                        {t("howItWorks.pipeline.stage5.title")}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {t("howItWorks.pipeline.stage5.subtitle")}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-foreground mb-4">
                    {t("howItWorks.pipeline.stage5.description")}
                  </p>
                  <ul className="space-y-2 ml-6 list-disc text-base text-foreground">
                    <li>{t("howItWorks.pipeline.stage5.points.0")}</li>
                    <li>{t("howItWorks.pipeline.stage5.points.1")}</li>
                    <li>{t("howItWorks.pipeline.stage5.points.2")}</li>
                    <li>{t("howItWorks.pipeline.stage5.points.3")}</li>
                  </ul>
                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      {t("howItWorks.pipeline.stage5.note")}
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
                        {t("howItWorks.pipeline.stage6.title")}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {t("howItWorks.pipeline.stage6.subtitle")}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-foreground mb-4">
                    {t("howItWorks.pipeline.stage6.description")}
                  </p>
                  <ul className="space-y-2 ml-6 list-disc text-base text-foreground">
                    <li>{t("howItWorks.pipeline.stage6.points.0")}</li>
                    <li>{t("howItWorks.pipeline.stage6.points.1")}</li>
                    <li>{t("howItWorks.pipeline.stage6.points.2")}</li>
                    <li>{t("howItWorks.pipeline.stage6.points.3")}</li>
                    <li>{t("howItWorks.pipeline.stage6.points.4")}</li>
                  </ul>
                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">
                      {t("howItWorks.pipeline.stage6.output")}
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
            {t("howItWorks.patternRecognition.title")}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p className="animate-fade-right animate-once animate-duration-500 animate-delay-100">
              {t("howItWorks.patternRecognition.description")}
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-200">
                <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {t("howItWorks.patternRecognition.nativeMethods.title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-2">
                      {t(
                        "howItWorks.patternRecognition.nativeMethods.description"
                      )}
                    </p>
                    <ul className="space-y-1 text-sm text-muted-foreground ml-4 list-disc">
                      <li>
                        {t(
                          "howItWorks.patternRecognition.nativeMethods.javascript"
                        )}
                      </li>
                      <li>
                        {t(
                          "howItWorks.patternRecognition.nativeMethods.python"
                        )}
                      </li>
                      <li>
                        {t("howItWorks.patternRecognition.nativeMethods.java")}
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-300">
                <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {t(
                        "howItWorks.patternRecognition.algorithmPatterns.title"
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-2">
                      {t(
                        "howItWorks.patternRecognition.algorithmPatterns.description"
                      )}
                    </p>
                    <ul className="space-y-1 text-sm text-muted-foreground ml-4 list-disc">
                      <li>
                        {t(
                          "howItWorks.patternRecognition.algorithmPatterns.items.0"
                        )}
                      </li>
                      <li>
                        {t(
                          "howItWorks.patternRecognition.algorithmPatterns.items.1"
                        )}
                      </li>
                      <li>
                        {t(
                          "howItWorks.patternRecognition.algorithmPatterns.items.2"
                        )}
                      </li>
                      <li>
                        {t(
                          "howItWorks.patternRecognition.algorithmPatterns.items.3"
                        )}
                      </li>
                      <li>
                        {t(
                          "howItWorks.patternRecognition.algorithmPatterns.items.4"
                        )}
                      </li>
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
            {t("howItWorks.exampleWalkthrough.title")}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p className="animate-fade-right animate-once animate-duration-500 animate-delay-100">
              {t("howItWorks.exampleWalkthrough.description")}
            </p>
            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-200">
              <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <CardTitle className="text-lg">
                    {t("howItWorks.exampleWalkthrough.inputCode")}
                  </CardTitle>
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
              {[1, 2, 3, 4, 5].map((step) => (
                <div
                  key={step}
                  className="flex gap-3 items-start animate-fade-left animate-once animate-duration-500"
                  style={{ animationDelay: `${300 + step * 100}ms` }}
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary dark:text-zinc-900 font-bold text-sm flex-shrink-0">
                    {step}
                  </div>
                  <div>
                    <p className="font-semibold">{stepTitles[step - 1]}</p>
                    <p className="text-sm text-muted-foreground">
                      {stepDescriptions[step - 1]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Limitations and Design Decisions */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground animate-fade-up animate-once animate-duration-500">
            {t("howItWorks.limitations.title")}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-100">
              <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <CardTitle className="text-lg">
                    {t("howItWorks.limitations.heuristicBased.title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {t("howItWorks.limitations.heuristicBased.description")}
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-200">
              <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <CardTitle className="text-lg">
                    {t("howItWorks.limitations.patternBasedRecognition.title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {t(
                      "howItWorks.limitations.patternBasedRecognition.description"
                    )}
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-300">
              <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <CardTitle className="text-lg">
                    {t("howItWorks.limitations.simpleParsingStrategy.title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {t(
                      "howItWorks.limitations.simpleParsingStrategy.description"
                    )}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Next Steps */}
        <section className="mb-12 rounded-lg border border-border bg-muted/40 p-6 animate-fade-up animate-once animate-duration-700 animate-delay-500">
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            {t("howItWorks.nextSteps.title")}
          </h2>
          <p className="mb-4 text-base leading-relaxed text-muted-foreground">
            {t("howItWorks.nextSteps.description")}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="outline">
              <Link href="/big-o-analyzer">
                {t("howItWorks.nextSteps.openAnalyzer")}
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/complexity-types">
                {t("howItWorks.nextSteps.viewComplexity")}
              </Link>
            </Button>
            <Button asChild className="text-white">
              <Link href="/getting-started">
                {t("howItWorks.nextSteps.gettingStarted")}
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
