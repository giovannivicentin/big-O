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
import FloatingLines from "@/components/floating-lines";

export default function UserGuide() {
  const { t, tArray } = useTranslation();

  const sections = [
    { id: "interface-overview", titleKey: "userGuide.interfaceOverview.title" },
    { id: "editor-features", titleKey: "userGuide.editorFeatures.title" },
    { id: "language-selection", titleKey: "userGuide.languageSelection.title" },
    {
      id: "theme-customization",
      titleKey: "userGuide.themeCustomization.title",
    },
    { id: "running-analysis", titleKey: "userGuide.runningAnalysis.title" },
    {
      id: "understanding-results",
      titleKey: "userGuide.understandingResults.title",
    },
    { id: "common-scenarios", titleKey: "userGuide.commonScenarios.title" },
    { id: "troubleshooting", titleKey: "userGuide.troubleshooting.title" },
    { id: "best-practices", titleKey: "userGuide.bestPractices.title" },
  ];

  // Arrays from i18n (with safe fallbacks)
  const jsFeatures =
    (tArray("userGuide.languageSelection.javascript.features") as string[]) ??
    [];
  const pythonFeatures =
    (tArray("userGuide.languageSelection.python.features") as string[]) ?? [];
  const javaFeatures =
    (tArray("userGuide.languageSelection.java.features") as string[]) ?? [];

  const analyzeButtonReasons =
    (tArray("userGuide.runningAnalysis.analyzeButton.reasons") as string[]) ??
    [];

  const analysisProcessSteps =
    (tArray("userGuide.runningAnalysis.analysisProcess.steps") as string[]) ??
    [];

  const suggestionsItems =
    (tArray("userGuide.understandingResults.suggestions.items") as string[]) ??
    [];

  const buttonDisabledReasons =
    (tArray("userGuide.troubleshooting.buttonDisabled.reasons") as string[]) ??
    [];

  const unexpectedComplexityReasons =
    (tArray(
      "userGuide.troubleshooting.unexpectedComplexity.reasons"
    ) as string[]) ?? [];

  const syntaxErrorsReasons =
    (tArray("userGuide.troubleshooting.syntaxErrors.reasons") as string[]) ??
    [];

  const takesTooLongSolutions =
    (tArray("userGuide.troubleshooting.takesTooLong.solutions") as string[]) ??
    [];

  // Footer text: string interpolation only
  const footerText = t("userGuide.footerText", {
    faq: t("userGuide.faqLink"),
    contact: t("userGuide.contactLink"),
  });

  return (
    <article className="min-h-screen bg-background">
      {/* Header */}
      <header className="relative border-b border-border bg-zinc-50 dark:bg-card animate-fade-down animate-once animate-duration-700 animate-ease-out overflow-hidden">
        <div className="absolute inset-0">
          <FloatingLines
            linesGradient={["#00AC8C", "#005845", "#009776"]}
            enabledWaves={["middle"]}
            lineCount={[4, 3]}
            lineDistance={[8, 6]}
            animationSpeed={0.5}
            interactive={false}
            parallax={false}
            mixBlendMode="screen"
            topWavePosition={undefined}
            middleWavePosition={undefined}
          />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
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
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {t("userGuide.tableOfContents")}
          </h2>
          <Card className="border-dashed bg-card/60 shadow-sm">
            <CardContent className="pt-5 pb-4">
              <nav className="grid gap-1 sm:gap-1.5">
                {sections.map((section, index) => (
                  <Link
                    key={section.id}
                    href={`#${section.id}`}
                    className="group flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-muted/80"
                  >
                    {/* Número */}
                    <span className="flex h-8 w-8 items-center justify-center rounded-full text-base bg-primary/10 font-semibold text-primary">
                      {String(index + 1).padStart(2)}
                    </span>

                    {/* Título */}
                    <span className="flex-1 truncate text-base font-medium text-foreground">
                      {t(section.titleKey)}
                    </span>

                    {/* Seta discreta */}
                    <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                ))}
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
            {/* Analyze Button */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Play className="h-5 w-5" />
                  {t("userGuide.runningAnalysis.analyzeButton.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  {t("userGuide.runningAnalysis.analyzeButton.description")}
                </p>
                <ul className="space-y-2 ml-6 list-disc text-sm text-muted-foreground">
                  {analyzeButtonReasons.map((reason, idx) => (
                    <li key={idx}>{reason}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Analysis Process */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  {t("userGuide.runningAnalysis.analysisProcess.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  {t("userGuide.runningAnalysis.analysisProcess.description")}
                </p>
                <ol className="space-y-2 ml-6 list-decimal text-sm text-muted-foreground">
                  {analysisProcessSteps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </CardContent>
            </Card>

            {/* Note */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                {t("userGuide.runningAnalysis.note")}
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
            {`6. ${t("userGuide.understandingResults.title")}`}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p>{t("userGuide.understandingResults.description")}</p>

            {/* Worst-Case Complexity */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  {t("userGuide.understandingResults.worstCase.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  {t("userGuide.understandingResults.worstCase.description")}
                </p>
                <div className="grid gap-2 grid-cols-2 md:grid-cols-4">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded" />
                    <span className="text-xs">
                      {t("userGuide.understandingResults.worstCase.green")}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-yellow-500 rounded" />
                    <span className="text-xs">
                      {t("userGuide.understandingResults.worstCase.yellow")}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-orange-500 rounded" />
                    <span className="text-xs">
                      {t("userGuide.understandingResults.worstCase.orange")}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-500 rounded" />
                    <span className="text-xs">
                      {t("userGuide.understandingResults.worstCase.red")}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Explanation */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  {t("userGuide.understandingResults.explanation.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {t("userGuide.understandingResults.explanation.description")}
                </p>
              </CardContent>
            </Card>

            {/* Suggestions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  {t("userGuide.understandingResults.suggestions.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  {t("userGuide.understandingResults.suggestions.description")}
                </p>
                <ul className="space-y-1 ml-4 list-disc text-sm text-muted-foreground">
                  {suggestionsItems.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Reference */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  {t("userGuide.understandingResults.reference.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {t("userGuide.understandingResults.reference.description")}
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
            {`7. ${t("userGuide.commonScenarios.title")}`}
          </h2>
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  {t("userGuide.commonScenarios.singleFunction.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {t("userGuide.commonScenarios.singleFunction.description")}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  {t("userGuide.commonScenarios.multipleFunctions.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {t("userGuide.commonScenarios.multipleFunctions.description")}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  {t("userGuide.commonScenarios.javaClasses.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {t("userGuide.commonScenarios.javaClasses.description")}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  {t("userGuide.commonScenarios.recursiveFunctions.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {t(
                    "userGuide.commonScenarios.recursiveFunctions.description"
                  )}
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
            {`8. ${t("userGuide.troubleshooting.title")}`}
          </h2>
          <div className="space-y-4">
            {/* Button disabled */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                  {t("userGuide.troubleshooting.buttonDisabled.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  <strong>
                    {t("userGuide.troubleshooting.buttonDisabled.causes")}
                  </strong>
                </p>
                <ul className="space-y-1 ml-4 list-disc text-sm text-muted-foreground">
                  {buttonDisabledReasons.map((reason, idx) => (
                    <li key={idx}>{reason}</li>
                  ))}
                </ul>
                <p className="text-sm text-muted-foreground mt-3">
                  <strong>
                    {t(
                      "userGuide.troubleshooting.buttonDisabled.solutionLabel"
                    ) ?? ""}
                  </strong>{" "}
                  {t("userGuide.troubleshooting.buttonDisabled.solution")}
                </p>
              </CardContent>
            </Card>

            {/* Unexpected complexity */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                  {t("userGuide.troubleshooting.unexpectedComplexity.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  <strong>
                    {t("userGuide.troubleshooting.unexpectedComplexity.causes")}
                  </strong>
                </p>
                <ul className="space-y-1 ml-4 list-disc text-sm text-muted-foreground">
                  {unexpectedComplexityReasons.map((reason, idx) => (
                    <li key={idx}>{reason}</li>
                  ))}
                </ul>
                <p className="text-sm text-muted-foreground mt-3">
                  <strong>
                    {t(
                      "userGuide.troubleshooting.unexpectedComplexity.solutionLabel"
                    ) ?? ""}
                  </strong>{" "}
                  {t("userGuide.troubleshooting.unexpectedComplexity.solution")}
                </p>
              </CardContent>
            </Card>

            {/* Syntax errors */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                  {t("userGuide.troubleshooting.syntaxErrors.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  <strong>
                    {t("userGuide.troubleshooting.syntaxErrors.causes")}
                  </strong>
                </p>
                <ul className="space-y-1 ml-4 list-disc text-sm text-muted-foreground">
                  {syntaxErrorsReasons.map((reason, idx) => (
                    <li key={idx}>{reason}</li>
                  ))}
                </ul>
                <p className="text-sm text-muted-foreground mt-3">
                  <strong>
                    {t(
                      "userGuide.troubleshooting.syntaxErrors.solutionLabel"
                    ) ?? ""}
                  </strong>{" "}
                  {t("userGuide.troubleshooting.syntaxErrors.solution")}
                </p>
              </CardContent>
            </Card>

            {/* Takes too long */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                  {t("userGuide.troubleshooting.takesTooLong.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {t("userGuide.troubleshooting.takesTooLong.description")}
                </p>
                <ul className="space-y-1 ml-4 list-disc text-sm text-muted-foreground mt-2">
                  {takesTooLongSolutions.map((solution, idx) => (
                    <li key={idx}>{solution}</li>
                  ))}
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
            {`9. ${t("userGuide.bestPractices.title")}`}
          </h2>
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  {t("userGuide.bestPractices.completeCode.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {t("userGuide.bestPractices.completeCode.description")}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  {t("userGuide.bestPractices.descriptiveNames.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {t("userGuide.bestPractices.descriptiveNames.description")}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  {t("userGuide.bestPractices.coreLogic.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {t("userGuide.bestPractices.coreLogic.description")}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  {t("userGuide.bestPractices.verifyManually.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {t("userGuide.bestPractices.verifyManually.description")}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  {t("userGuide.bestPractices.learning.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {t("userGuide.bestPractices.learning.description")}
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
          <p className="text-center text-sm text-muted-foreground">
            {footerText}
          </p>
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
