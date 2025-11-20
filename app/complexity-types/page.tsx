"use client";

import Image from "next/image";
import { useTranslation } from "@/hooks/use-translation";
import FloatingLines from "@/components/FloatingLines";

export default function ComplexityPage() {
  const { t, tArray } = useTranslation();

  const complexities = [
    {
      name: "O(1)",
      title: t("complexityTypes.O(1).title"),
      rating: t("complexityTypes.O(1).rating"),
      color: "text-green-600 dark:text-green-300",
      bgColor:
        "bg-green-50 border-green-200 dark:bg-green-900/30 dark:border-green-600",
      description: t("complexityTypes.O(1).description"),
      examples: tArray("complexityTypes.O(1).examples") || [],
    },
    {
      name: "O(log n)",
      title: t("complexityTypes.O(log n).title"),
      rating: t("complexityTypes.O(log n).rating"),
      color: "text-blue-600 dark:text-blue-300",
      bgColor:
        "bg-blue-50 border-blue-200 dark:bg-blue-900/30 dark:border-blue-600",
      description: t("complexityTypes.O(log n).description"),
      examples: tArray("complexityTypes.O(log n).examples") || [],
    },
    {
      name: "O(n)",
      title: t("complexityTypes.O(n).title"),
      rating: t("complexityTypes.O(n).rating"),
      color: "text-yellow-600 dark:text-yellow-300",
      bgColor:
        "bg-yellow-50 border-yellow-200 dark:bg-yellow-900/30 dark:border-yellow-600",
      description: t("complexityTypes.O(n).description"),
      examples: tArray("complexityTypes.O(n).examples") || [],
    },
    {
      name: "O(n log n)",
      title: t("complexityTypes.O(n log n).title"),
      rating: t("complexityTypes.O(n log n).rating"),
      color: "text-orange-600 dark:text-orange-300",
      bgColor:
        "bg-orange-50 border-orange-200 dark:bg-orange-900/30 dark:border-orange-600",
      description: t("complexityTypes.O(n log n).description"),
      examples: tArray("complexityTypes.O(n log n).examples") || [],
    },
    {
      name: "O(n²)",
      title: t("complexityTypes.O(n²).title"),
      rating: t("complexityTypes.O(n²).rating"),
      color: "text-orange-700 dark:text-orange-400",
      bgColor:
        "bg-orange-100 border-orange-300 dark:bg-orange-950/30 dark:border-orange-700",
      description: t("complexityTypes.O(n²).description"),
      examples: tArray("complexityTypes.O(n²).examples") || [],
    },
    {
      name: "O(2ⁿ)",
      title: t("complexityTypes.O(2ⁿ).title"),
      rating: t("complexityTypes.O(2ⁿ).rating"),
      color: "text-red-600 dark:text-red-300",
      bgColor:
        "bg-red-50 border-red-200 dark:bg-red-900/30 dark:border-red-600",
      description: t("complexityTypes.O(2ⁿ).description"),
      examples: tArray("complexityTypes.O(2ⁿ).examples") || [],
    },
    {
      name: "O(n!)",
      title: t("complexityTypes.O(n!).title"),
      rating: t("complexityTypes.O(n!).rating"),
      color: "text-red-700 dark:text-red-400",
      bgColor:
        "bg-red-100 border-red-300 dark:bg-red-950/30 dark:border-red-700",
      description: t("complexityTypes.O(n!).description"),
      examples: tArray("complexityTypes.O(n!).examples") || [],
    },
  ];

  return (
    <article className="min-h-screen bg-background">
      {/* Header */}
      <header className="relative border-b border-border bg-zinc-50 dark:bg-card animate-fade-down animate-once animate-duration-700 animate-ease-out overflow-hidden">
        <div className="absolute inset-0">
          <FloatingLines
            linesGradient={["#00AC8C", "#005845", "#009776"]}
            enabledWaves={["middle", "bottom", "top"]}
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
            {t("complexityTypes.title")}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed animate-fade-up animate-once animate-duration-500 animate-delay-200">
            {t("complexityTypes.subtitle")}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
        {/* Introduction */}
        <section className="mb-12 animate-fade-up animate-once animate-duration-500 animate-delay-300">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            {t("complexityTypes.whatYouNeedToKnow")}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            {[0, 1, 2].map((idx) => (
              <p
                key={idx}
                className="animate-fade-right animate-once animate-duration-500"
                style={{ animationDelay: `${400 + idx * 100}ms` }}
              >
                {t(`complexityTypes.intro${idx + 1}`)}
              </p>
            ))}
          </div>
        </section>

        {/* Big O Explanation */}
        <section className="mb-12 animate-fade-up animate-once animate-duration-500 animate-delay-500">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            {t("complexityTypes.bestTitle")}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            {[1, 2].map((idx) => (
              <p
                key={idx}
                className="animate-fade-right animate-once animate-duration-500"
                style={{ animationDelay: `${600 + (idx - 1) * 100}ms` }}
              >
                {t(`complexityTypes.best${idx}`)}
              </p>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="mb-12 animate-fade-up animate-once animate-duration-500 animate-delay-700">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            {t("complexityTypes.howItWorksTitle")}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <p className="animate-fade-right animate-once animate-duration-500 animate-delay-[800ms]">
              {t("complexityTypes.howItWorks1")}
            </p>
            <ul className="ml-6 list-disc space-y-2 animate-fade-right animate-once animate-duration-500 animate-delay-[900ms]">
              <li>
                <strong>O</strong> {t("complexityTypes.howItWorksO")}
              </li>
              <li>
                <strong>n</strong> {t("complexityTypes.howItWorksN")}
              </li>
            </ul>
            <p className="animate-fade-right animate-once animate-duration-500 animate-delay-[1000ms]">
              {t("complexityTypes.howItWorks2")}
            </p>
            <p className="animate-fade-right animate-once animate-duration-500 animate-delay-[1100ms]">
              {t("complexityTypes.howItWorks3")}
            </p>
          </div>
        </section>

        {/* Complexity Types */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-semibold text-foreground animate-fade-up animate-once animate-duration-500">
            {t("complexityTypes.typesTitle")}
          </h2>
          <div className="space-y-6">
            {complexities.map((complexity, index) => (
              <div
                key={complexity.name}
                className={`rounded-lg border p-6 ${complexity.bgColor}
                  animate-fade-up animate-once animate-duration-500
                  hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out`}
                style={{ animationDelay: `${200 + index * 100}ms` }}
              >
                <div className="mb-3 flex items-center gap-3">
                  <h3 className={`text-xl font-bold ${complexity.color}`}>
                    {complexity.name}
                  </h3>
                  <span className="text-lg font-medium text-foreground">
                    - {complexity.title}
                  </span>
                  <span
                    className={`ml-auto text-sm font-semibold ${complexity.color}`}
                  >
                    {complexity.rating}
                  </span>
                </div>
                <p className="mb-4 text-base leading-relaxed text-foreground">
                  {complexity.description}
                </p>
                <div>
                  <h4 className="mb-2 text-sm font-semibold text-foreground">
                    {t("complexityTypes.examplesLabel")}
                  </h4>
                  <ul className="ml-4 list-disc space-y-1">
                    {complexity.examples.map((example, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground">
                        {example}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            <div className="flex justify-center animate-zoom-in animate-once animate-duration-700 animate-delay-[1000ms]">
              <Image
                src={"/Big-O-Chart.png"}
                width={650}
                height={400}
                alt="Big O Chart"
                quality={100}
                priority
                className="rounded-lg shadow-md"
              />
            </div>
          </div>
        </section>

        {/* Best Practices */}
        <section className="mb-12 animate-fade-up animate-once animate-duration-500 animate-delay-[1200ms]">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            {t("complexityTypes.commonAlgorithmsTitle")}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            {[1, 2].map((idx) => (
              <p key={idx}>{t(`complexityTypes.commonAlgorithms${idx}`)}</p>
            ))}
            <ul className="ml-6 list-disc space-y-2">
              <li>
                <strong>Quick Sort</strong>: {t("complexityTypes.quickSort")}
              </li>
              <li>
                <strong>Heap Sort</strong>: {t("complexityTypes.heapSort")}
              </li>
              <li>
                <strong>Merge Sort</strong>: {t("complexityTypes.mergeSort")}
              </li>
              <li>
                <strong>Bubble / Insertion / Selection Sort</strong>:{" "}
                {t("complexityTypes.bubbleSort")}
              </li>
            </ul>
          </div>
        </section>

        {/* Why it matters */}
        <section className="mb-12 animate-fade-up animate-once animate-duration-500 animate-delay-[1400ms]">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">
            {t("complexityTypes.whyItMattersTitle")}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            {[1, 2, 3].map((idx) => (
              <p key={idx}>{t(`complexityTypes.whyItMatters${idx}`)}</p>
            ))}
          </div>
        </section>

        {/* Conclusion */}
        <section className="rounded-lg border border-border bg-muted/30 p-6 animate-fade-up animate-once animate-duration-700 animate-delay-[1600ms]">
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            {t("complexityTypes.conclusionTitle")}
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            {t("complexityTypes.conclusion")}
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/20 animate-fade-up animate-once animate-duration-500 animate-delay-[1800ms]">
        <div className="mx-auto max-w-4xl px-6 py-8 sm:px-8 lg:px-12">
          <p className="text-center text-sm text-muted-foreground">
            {t("complexityTypes.footerText")}
          </p>
        </div>
      </footer>
    </article>
  );
}
