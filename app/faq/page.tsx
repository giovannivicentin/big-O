"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  HelpCircle,
  ArrowRight,
  BookOpen,
  Code2,
  AlertCircle,
} from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useTranslation } from "@/hooks/use-translation";
import FloatingLines from "@/components/floating-lines";

export default function Faq() {
  const { t } = useTranslation();

  const faqCategories = [
    {
      title: t("faq.aboutBigO.title"),
      icon: BookOpen,
      questions: [
        {
          question: t("faq.aboutBigO.whatIs.question"),
          answer: t("faq.aboutBigO.whatIs.answer"),
        },
        {
          question: t("faq.aboutBigO.whyImportant.question"),
          answer: t("faq.aboutBigO.whyImportant.answer"),
        },
        {
          question: t("faq.aboutBigO.worstCase.question"),
          answer: t("faq.aboutBigO.worstCase.answer"),
        },
        {
          question: t("faq.aboutBigO.timeVsSpace.question"),
          answer: t("faq.aboutBigO.timeVsSpace.answer"),
        },
        {
          question: t("faq.aboutBigO.lowerBetter.question"),
          answer: t("faq.aboutBigO.lowerBetter.answer"),
        },
      ],
    },
    {
      title: t("faq.usingAnalyzer.title"),
      icon: Code2,
      questions: [
        {
          question: t("faq.usingAnalyzer.accuracy.question"),
          answer: t("faq.usingAnalyzer.accuracy.answer"),
        },
        {
          question: t("faq.usingAnalyzer.cantAnalyze.question"),
          answer: t("faq.usingAnalyzer.cantAnalyze.answer"),
        },
        {
          question: t("faq.usingAnalyzer.executeCode.question"),
          answer: t("faq.usingAnalyzer.executeCode.answer"),
        },
        {
          question: t("faq.usingAnalyzer.multipleFunctions.question"),
          answer: t("faq.usingAnalyzer.multipleFunctions.answer"),
        },
        {
          question: t("faq.usingAnalyzer.recursiveUnexpected.question"),
          answer: t("faq.usingAnalyzer.recursiveUnexpected.answer"),
        },
        {
          question: t("faq.usingAnalyzer.betterResults.question"),
          answer: t("faq.usingAnalyzer.betterResults.answer"),
        },
      ],
    },
    {
      title: t("faq.languageSupport.title"),
      icon: Code2,
      questions: [
        {
          question: t("faq.languageSupport.supported.question"),
          answer: t("faq.languageSupport.supported.answer"),
        },
        {
          question: t("faq.languageSupport.allFeatures.question"),
          answer: t("faq.languageSupport.allFeatures.answer"),
        },
        {
          question: t("faq.languageSupport.externalLibs.question"),
          answer: t("faq.languageSupport.externalLibs.answer"),
        },
        {
          question: t("faq.languageSupport.unsupported.question"),
          answer: t("faq.languageSupport.unsupported.answer"),
        },
      ],
    },
    {
      title: t("faq.complexityClasses.title"),
      icon: BookOpen,
      questions: [
        {
          question: t("faq.complexityClasses.O(1).question"),
          answer: t("faq.complexityClasses.O(1).answer"),
        },
        {
          question: t("faq.complexityClasses.O(log n).question"),
          answer: t("faq.complexityClasses.O(log n).answer"),
        },
        {
          question: t("faq.complexityClasses.O(n).question"),
          answer: t("faq.complexityClasses.O(n).answer"),
        },
        {
          question: t("faq.complexityClasses.O(n log n).question"),
          answer: t("faq.complexityClasses.O(n log n).answer"),
        },
        {
          question: t("faq.complexityClasses.O(n²).question"),
          answer: t("faq.complexityClasses.O(n²).answer"),
        },
        {
          question: t("faq.complexityClasses.O(2ⁿ).question"),
          answer: t("faq.complexityClasses.O(2ⁿ).answer"),
        },
        {
          question: t("faq.complexityClasses.O(n!).question"),
          answer: t("faq.complexityClasses.O(n!).answer"),
        },
      ],
    },
    {
      title: t("faq.limitations.title"),
      icon: AlertCircle,
      questions: [
        {
          question: t("faq.limitations.analyzerLimitations.question"),
          answer: t("faq.limitations.analyzerLimitations.answer"),
        },
        {
          question: t("faq.limitations.noSpace.question"),
          answer: t("faq.limitations.noSpace.answer"),
        },
        {
          question: t("faq.limitations.incorrectResult.question"),
          answer: t("faq.limitations.incorrectResult.answer"),
        },
        {
          question: t("faq.limitations.trustSuggestions.question"),
          answer: t("faq.limitations.trustSuggestions.answer"),
        },
        {
          question: t("faq.limitations.offline.question"),
          answer: t("faq.limitations.offline.answer"),
        },
        {
          question: t("faq.limitations.reportIssues.question"),
          answer: t("faq.limitations.reportIssues.answer"),
        },
      ],
    },
  ];

  return (
    <article className="min-h-screen bg-background">
      {/* Header */}
      <header className="relative border-b border-border bg-zinc-50 dark:bg-card animate-fade-down animate-once animate-duration-700 animate-ease-out overflow-hidden">
        <div className="absolute inset-0">
          <FloatingLines
            linesGradient={["#00AC8C", "#005845", "#009776"]}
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
          <div className="flex items-center gap-3 mb-6 animate-fade-up animate-once animate-duration-500 animate-delay-100">
            <HelpCircle className="h-8 w-8 text-primary" />
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              {t("faq.title")}
            </h1>
          </div>
          <p className="text-lg text-muted-foreground leading-relaxed animate-fade-up animate-once animate-duration-500 animate-delay-200">
            {t("faq.subtitle")}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
        {/* Quick Links */}
        <section className="mb-12 animate-fade-up animate-once animate-duration-500 animate-delay-300">
          <Card className="hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ease-out">
            <CardHeader>
              <CardTitle>{t("faq.quickNavigation")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {faqCategories.map((category) => (
                  <Button
                    key={category.title}
                    asChild
                    variant="outline"
                    size="sm"
                  >
                    {/* Anchor simples pra navegação na mesma página */}
                    <a
                      href={`#${category.title
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
                      {category.title}
                    </a>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* FAQ Categories */}
        {faqCategories.map((category) => {
          const Icon = category.icon;
          const categoryId = category.title.toLowerCase().replace(/\s+/g, "-");

          return (
            <section
              key={category.title}
              id={categoryId}
              className="mb-12 scroll-mt-8 animate-fade-up animate-once animate-duration-500"
            >
              <div className="flex items-center gap-3 mb-6">
                <Icon className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-semibold text-foreground">
                  {category.title}
                </h2>
              </div>

              <div className="space-y-4">
                {category.questions.map((faq, index) => (
                  <Collapsible key={index} className="group">
                    <Card
                      className="
                        relative overflow-hidden border-border
                        transition-all duration-300
                        hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10
                        hover:bg-muted/30 dark:hover:bg-muted/40
                        hover:-translate-y-0.5
                        p-0
                      "
                    >
                      {/* Entire header block (including padding) is clickable */}
                      <CollapsibleTrigger asChild>
                        <button className="w-full text-left cursor-pointer flex items-stretch">
                          <CardHeader className="w-full py-6 px-6 transition-colors duration-200">
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-left text-lg pr-4 group-hover:text-primary transition-colors duration-200">
                                {faq.question}
                              </CardTitle>
                              <div className="flex-shrink-0">
                                <ArrowRight className="h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:text-primary group-hover:scale-110 group-data-[state=open]:rotate-90" />
                              </div>
                            </div>
                          </CardHeader>
                        </button>
                      </CollapsibleTrigger>

                      <CollapsibleContent className="data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up">
                        <CardContent className="pt-0 pb-6 px-6">
                          <div className="pl-1 border-l-2 border-primary/20 group-data-[state=open]:border-primary/40 transition-colors duration-300">
                            <p className="text-base leading-relaxed text-muted-foreground pl-4">
                              {faq.answer}
                            </p>
                          </div>
                        </CardContent>
                      </CollapsibleContent>
                    </Card>
                  </Collapsible>
                ))}
              </div>
            </section>
          );
        })}

        {/* Still Have Questions */}
        <section className="mb-12 rounded-lg animate-fade-up animate-once animate-duration-700">
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            {t("faq.stillHaveQuestions")}
          </h2>
          <p className="mb-4 text-base leading-relaxed text-muted-foreground">
            {t("faq.stillHaveQuestionsText")}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="outline">
              <Link href="/user-guide">
                <BookOpen className="mr-2 h-4 w-4" />
                {t("faq.userGuide")}
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/getting-started">{t("faq.gettingStarted")}</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/how-it-works">{t("faq.howItWorks")}</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">{t("faq.contactUs")}</Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/20 animate-fade-up animate-once animate-duration-500">
        <div className="mx-auto max-w-4xl px-6 py-8 sm:px-8 lg:px-12">
          <p className="text-center text-sm text-muted-foreground">
            {t("faq.footerText.beforeUserGuide")}{" "}
            <Link href="/user-guide" className="text-primary hover:underline">
              {t("faq.footerText.userGuideLink")}
            </Link>{" "}
            {t("faq.footerText.betweenLinks")}{" "}
            <Link href="/contact" className="text-primary hover:underline">
              {t("faq.footerText.contactLink")}
            </Link>{" "}
            {t("faq.footerText.afterContact")}
          </p>
        </div>
      </footer>
    </article>
  );
}
