"use client";

import { useEffect } from "react";
import { useTranslation } from "@/hooks/use-translation";
import { Button } from "@/components/ui/button";
import Threads from "../components/Threads";
import BlurText from "@/components/blur-text";
import { useSidebar } from "@/components/ui/sidebar";

import Link from "next/link";
import {
  Code2,
  Zap,
  BookOpen,
  ArrowRight,
  Languages,
  Lightbulb,
  BarChart3,
} from "lucide-react";

export default function Home() {
  const { t } = useTranslation();
  const { open, openMobile } = useSidebar();

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
    }, 250);

    return () => clearTimeout(timeoutId);
  }, [open, openMobile]);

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
    <div className="bg-background w-full max-w-none">
      {/* Hero Section */}
      <section className="relative w-full max-w-none overflow-hidden">
        <div
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
            inset: 0,
          }}
        >
          <Threads
            color={[0.3, 0.8, 0.85]}
            amplitude={1.6}
            distance={0.3}
            enableMouseInteraction={false}
          />
        </div>

        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-b from-hero-gradient-start/50 to-background pointer-events-none" />

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />

        {/* Animated Gradient Orbs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute top-1/3 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none animate-pulse" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-8 sm:px-8 lg:px-12 flex flex-col items-center justify-center min-h-[90dvh] w-full">
          <h1>
            <BlurText
              text={t("home.title")}
              delay={200}
              animateBy="words"
              direction="top"
              className="text-balance text-5xl sm:text-6xl lg:text-7xl mb-1 font-bold text-foreground leading-tight tracking-tighter"
              animationFrom={undefined}
              animationTo={undefined}
              onAnimationComplete={undefined}
            />
          </h1>

          <p className="max-w-xl text-center text-sm text-muted-foreground/80 mb-10 animate-delay-[800ms] animate-fade animate-duration-400">
            {t("home.description")}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 w-full sm:w-auto px-6 sm:px-0">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto relative rounded-lg px-8 py-6 overflow-hidden group bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/50 transition-all ease-out duration-300 animate-delay-[900ms] animate-fade animate-duration-400"
            >
              <Link
                href="/big-o-analyzer"
                className="relative inline-flex items-center justify-center gap-2"
              >
                <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 rotate-12 group-hover:-translate-x-40 ease" />
                <Code2
                  className="relative h-5 w-5 dark:text-zinc-900"
                  strokeWidth={2}
                />
                <span className="relative font-semibold dark:text-zinc-900">
                  {t("home.tryAnalyzer")}
                </span>
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto rounded-lg px-8 py-6 border border-border/50 dark:hover:bg-white/5 transition-all ease-out duration-300 group animate-delay-[1000ms] animate-fade animate-duration-400"
            >
              <Link
                href="/getting-started"
                className="inline-flex items-center gap-2"
              >
                {t("home.getStarted")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border/50 mx-auto  px-6 py-20 sm:px-8 lg:px-12 bg-zinc-50 dark:bg-card w-full">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-3xl sm:text-4xl font-bold text-foreground">
            {t("home.features.title") || "Powerful Features"}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need to master algorithmic complexity
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative rounded-lg border border-border/50 bg-gradient-to-br from-white/5 to-white/0 p-6 transition-all duration-300 hover:border-primary/30 hover:bg-gradient-to-br hover:from-primary/10 hover:to-white/0 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="border-t border-border/50 bg-gradient-to-b from-white/2 to-transparent">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="mb-4 text-3xl sm:text-4xl font-bold text-foreground">
              {t("home.howItWorks.title") || "How It Works"}
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              {t("home.howItWorks.description") ||
                "Three simple steps to complexity enlightenment"}
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="rounded-lg border border-border/50 bg-gradient-to-br from-white/5 to-white/0 p-8 h-full">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border/50 bg-zinc-50 dark:bg-card">
        <div className="mx-auto max-w-4xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="relative rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 p-12 overflow-hidden">
            {/* Background accent */}
            <div className="absolute -right-32 -top-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 text-center">
              <h2 className="mb-4 text-3xl sm:text-4xl font-bold text-foreground">
                {t("home.cta.title") || "Ready to Optimize?"}
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                {t("home.cta.description")}
              </p>
              <Button
                asChild
                size="lg"
                className="relative rounded-lg px-8 py-6 overflow-hidden group bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/50 transition-all ease-out duration-300"
              >
                <Link
                  href="/big-o-analyzer"
                  className="relative inline-flex items-center justify-center gap-2"
                >
                  <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 rotate-12 group-hover:-translate-x-40 ease" />
                  <BarChart3
                    className="relative h-5 w-5 dark:text-zinc-900"
                    strokeWidth={2}
                  />
                  <span className="relative font-semibold dark:text-zinc-900">
                    {t("home.cta.button")}
                  </span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
