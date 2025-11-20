"use client";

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
import { useTranslation } from "@/hooks/use-translation";
import FloatingLines from "@/components/FloatingLines"; // ⬅️ novo import

const step2ExampleCode = `function binarySearch(sortedArr, target) {
  let left = 0;
  let right = sortedArr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (sortedArr[mid] === target) return mid;

    if (sortedArr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}

console.log(binarySearch([1, 3, 5, 7, 9], 7));`;

export default function GettingStarted() {
  const { t } = useTranslation();

  const footerText = t("gettingStarted.footerText", {
    faq: t("gettingStarted.faqLink"),
    userGuide: t("gettingStarted.userGuideLink"),
  });

  return (
    <article className="min-h-screen bg-gradient-to-b from-background via-background to-muted/40">
      {/* Header */}
      <div className="relative border-b border-border bg-zinc-100/90 dark:bg-card/95 backdrop-blur-sm animate-fade-down animate-once animate-duration-700 animate-ease-out overflow-hidden">
        {/* Floating lines background */}
        <div className="absolute inset-0">
          <FloatingLines
            linesGradient={["#00AC8C", "#005845", "#009776"]}
            enabledWaves={["bottom", "top"]}
            lineCount={[8, 5]}
            lineDistance={[8, 6]}
            animationSpeed={0.8}
            interactive={false}
            parallax={false}
            mixBlendMode="screen"
          />
        </div>

        {/* Header content */}
        <div className="relative z-10 mx-auto max-w-4xl px-4 py-12 sm:px-8 lg:px-12">
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl animate-fade-up animate-once animate-duration-500 animate-delay-100">
            {t("gettingStarted.title")}
          </h1>
          <p className="text-lg text-foreground leading-relaxed dark:text-muted-foreground animate-fade-up animate-once animate-duration-500 animate-delay-200">
            {t("gettingStarted.subtitle")}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto sm:max-w-4xl px-6 py-12 sm:px-8 lg:px-12 space-y-12">
        {/* Quick Start */}
        <section className="mb-12 animate-fade-up animate-once animate-duration-500 animate-delay-300">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            {t("gettingStarted.quickStart.title")}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p className="animate-fade-right animate-once animate-duration-500 animate-delay-[400ms]">
              {t("gettingStarted.quickStart.description1")}
            </p>
            <div className="flex sm:gap-4 justify-between sm:justify-start mt-6 gap-1 animate-fade-up animate-once animate-duration-500 animate-delay-500">
              <Button asChild size="lg" className="dark:text-zinc-900">
                <Link href="/big-o-analyzer">
                  <Sparkles className="h-4 w-4" />
                  {t("gettingStarted.quickStart.tryAnalyzer")}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/how-it-works">
                  {t("gettingStarted.quickStart.learnHow")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Step-by-Step Guide */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-semibold text-foreground animate-fade-up animate-once animate-duration-500">
            {t("gettingStarted.stepByStep.title")}
          </h2>
          <div className="space-y-6">
            {/* Step 1 */}
            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-100">
              <Card className="shadow-sm hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground dark:text-zinc-900 font-bold">
                      1
                    </div>
                    <CardTitle>
                      {t("gettingStarted.stepByStep.step1.title")}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-foreground mb-4">
                    {t("gettingStarted.stepByStep.step1.description")}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">JavaScript</Badge>
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="secondary">Java</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Step 2 */}
            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-200">
              <Card className="shadow-sm hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground dark:text-zinc-900 font-bold">
                      2
                    </div>
                    <CardTitle>
                      {t("gettingStarted.stepByStep.step2.title")}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-foreground mb-4">
                    {t("gettingStarted.stepByStep.step2.description")}
                  </p>
                  <div className="bg-muted p-4 rounded-lg font-mono text-sm">
                    <pre className="overflow-x-auto">
                      <code className="text-foreground">
                        {step2ExampleCode}
                      </code>
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Step 3 */}
            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-300">
              <Card className="shadow-sm hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground dark:text-zinc-900 font-bold">
                      3
                    </div>
                    <CardTitle>
                      {t("gettingStarted.stepByStep.step3.title")}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-foreground mb-4">
                    {t("gettingStarted.stepByStep.step3.description")}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span>
                      {t("gettingStarted.stepByStep.step3.validation")}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Step 4 */}
            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-[400ms]">
              <Card className="shadow-sm hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground dark:text-zinc-900 font-bold">
                      4
                    </div>
                    <CardTitle>
                      {t("gettingStarted.stepByStep.step4.title")}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-foreground mb-4">
                    {t("gettingStarted.stepByStep.step4.description")}
                  </p>
                  <div className="bg-muted p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-sm">
                      <Sparkles className="h-4 w-4 text-primary" />
                      <span className="text-foreground">
                        {t("gettingStarted.stepByStep.step4.note")}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Step 5 */}
            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-500">
              <Card className="shadow-sm hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground dark:text-zinc-900 font-bold">
                      5
                    </div>
                    <CardTitle>
                      {t("gettingStarted.stepByStep.step5.title")}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-foreground mb-4">
                    {t("gettingStarted.stepByStep.step5.description")}
                  </p>
                  <ul className="space-y-3 ml-6 list-disc">
                    <li className="text-base text-foreground">
                      {t("gettingStarted.stepByStep.step5.worstCase")}
                    </li>
                    <li className="text-base text-foreground">
                      {t("gettingStarted.stepByStep.step5.explanation")}
                    </li>
                    <li className="text-base text-foreground">
                      {t("gettingStarted.stepByStep.step5.suggestions")}
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Supported Languages */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground animate-fade-up animate-once animate-duration-500">
            {t("gettingStarted.supportedLanguages.title")}
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-100">
              <Card className="shadow-sm h-full hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Languages className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">
                      {t("gettingStarted.supportedLanguages.javascript.title")}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {t(
                      "gettingStarted.supportedLanguages.javascript.description"
                    )}
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-200">
              <Card className="shadow-sm h-full hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Languages className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">
                      {t("gettingStarted.supportedLanguages.python.title")}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {t("gettingStarted.supportedLanguages.python.description")}
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-300">
              <Card className="shadow-sm h-full hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Languages className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">
                      {t("gettingStarted.supportedLanguages.java.title")}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {t("gettingStarted.supportedLanguages.java.description")}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Tips and Best Practices */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground animate-fade-up animate-once animate-duration-500">
            {t("gettingStarted.tips.title")}
          </h2>
          <div className="space-y-4">
            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-100">
              <Card className="shadow-sm hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code className="h-5 w-5" />
                    {t("gettingStarted.tips.completeFunctions.title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-foreground">
                    {t("gettingStarted.tips.completeFunctions.description")}
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-200">
              <Card className="shadow-sm hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code className="h-5 w-5" />
                    {t("gettingStarted.tips.meaningfulNames.title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-foreground">
                    {t("gettingStarted.tips.meaningfulNames.description")}
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-300">
              <Card className="shadow-sm hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code className="h-5 w-5" />
                    {t("gettingStarted.tips.coreLogic.title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-foreground">
                    {t("gettingStarted.tips.coreLogic.description")}
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-[400ms]">
              <Card className="shadow-sm hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code className="h-5 w-5" />
                    {t("gettingStarted.tips.limitations.title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-foreground">
                    {t("gettingStarted.tips.limitations.description")}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Example Use Cases */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold text-foreground animate-fade-up animate-once animate-duration-500">
            {t("gettingStarted.useCases.title")}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-100">
                <Card className="shadow-sm h-full hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {t("gettingStarted.useCases.learning.title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {t("gettingStarted.useCases.learning.description")}
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-200">
                <Card className="shadow-sm h-full hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {t("gettingStarted.useCases.interviews.title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {t("gettingStarted.useCases.interviews.description")}
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-300">
                <Card className="shadow-sm h-full hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {t("gettingStarted.useCases.optimization.title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {t("gettingStarted.useCases.optimization.description")}
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="rounded-xl animate-fade-up animate-once animate-duration-500 animate-delay-[400ms]">
                <Card className="shadow-sm h-full hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {t("gettingStarted.useCases.educational.title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {t("gettingStarted.useCases.educational.description")}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Next Steps */}
        <section className="mb-12 rounded-lg border border-border bg-muted/40 p-6 animate-fade-up animate-once animate-duration-700 animate-delay-500">
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            {t("gettingStarted.nextSteps.title")}
          </h2>
          <p className="mb-4 text-base leading-relaxed text-muted-foreground">
            {t("gettingStarted.nextSteps.description")}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="outline">
              <Link href="/big-o-analyzer">
                <Sparkles className="mr-2 h-4 w-4" />
                {t("gettingStarted.nextSteps.openAnalyzer")}
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/complexity-types">
                {t("gettingStarted.nextSteps.viewComplexity")}
              </Link>
            </Button>
            <Button asChild className="text-white">
              <Link href="/how-it-works">
                {t("gettingStarted.nextSteps.continue")}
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
              {t("gettingStarted.faqLink")}
            </Link>
            <span>•</span>
            <Link href="/user-guide" className="text-primary hover:underline">
              {t("gettingStarted.userGuideLink")}
            </Link>
          </p>
        </div>
      </footer>
    </article>
  );
}
