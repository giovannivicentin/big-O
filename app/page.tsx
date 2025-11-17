"use client";

import { useTranslation } from "@/hooks/use-translation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Sparkles, Code2, Zap, BookOpen, ArrowRight, Languages, Clock, Lightbulb } from "lucide-react";

export default function Home() {
  const { t } = useTranslation();

  const features = [
    {
      icon: Languages,
      title: t("home.features.multiLanguage.title"),
      description: t("home.features.multiLanguage.description"),
    },
    {
      icon: Zap,
      title: t("home.features.realTime.title"),
      description: t("home.features.realTime.description"),
    },
    {
      icon: Lightbulb,
      title: t("home.features.detailed.title"),
      description: t("home.features.detailed.description"),
    },
    {
      icon: BookOpen,
      title: t("home.features.educational.title"),
      description: t("home.features.educational.description"),
    },
  ];

  const steps = [
    {
      title: t("home.howItWorks.step1.title"),
      description: t("home.howItWorks.step1.description"),
    },
    {
      title: t("home.howItWorks.step2.title"),
      description: t("home.howItWorks.step2.description"),
    },
    {
      title: t("home.howItWorks.step3.title"),
      description: t("home.howItWorks.step3.description"),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="text-center">
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {t("home.title")}
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              {t("home.subtitle")}
            </p>
            <p className="mx-auto mb-10 max-w-2xl text-base text-muted-foreground">
              {t("home.description")}
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="relative rounded-md px-8 py-6 overflow-hidden group bg-primary text-white hover:bg-gradient-to-r hover:from-primary hover:to-primary/80 hover:ring-2 hover:ring-offset-2 hover:ring-primary/50 transition-all ease-out duration-300">
                <Link href="/big-o-analyzer" className="relative inline-flex items-center justify-center gap-2">
                  <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 rotate-12 group-hover:-translate-x-40 ease"></span>
                  <Sparkles className="relative h-5 w-5" strokeWidth={2} />
                  <span className="relative font-bold">{t("home.tryAnalyzer")}</span>
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/getting-started" className="inline-flex items-center gap-2">
                  {t("home.getStarted")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-12">
        <h2 className="mb-12 text-center text-3xl font-bold text-foreground">
          {t("home.features.title")}
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-3xl font-bold text-foreground">
              {t("home.howItWorks.title")}
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              {t("home.howItWorks.description")}
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <Card key={index} className="relative">
                <CardHeader>
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    {index + 1}
                  </div>
                  <CardTitle className="text-xl">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {step.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8 lg:px-12">
          <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
            <CardHeader className="text-center">
              <CardTitle className="mb-4 text-3xl font-bold text-foreground">
                {t("home.cta.title")}
              </CardTitle>
              <CardDescription className="text-lg">
                {t("home.cta.description")}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Button asChild size="lg" className="relative rounded-md px-8 py-6 overflow-hidden group bg-primary text-white hover:bg-gradient-to-r hover:from-primary hover:to-primary/80 hover:ring-2 hover:ring-offset-2 hover:ring-primary/50 transition-all ease-out duration-300">
                <Link href="/big-o-analyzer" className="relative inline-flex items-center justify-center gap-2">
                  <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 rotate-12 group-hover:-translate-x-40 ease"></span>
                  <Code2 className="relative h-5 w-5" strokeWidth={2} />
                  <span className="relative font-bold">{t("home.cta.button")}</span>
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
