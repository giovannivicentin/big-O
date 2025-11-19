"use client";

import Image from "next/image";
import { useTranslation } from "@/hooks/use-translation";
import { motion, easeOut } from "motion/react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: easeOut },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const cardVariant = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: easeOut },
  whileHover: {
    y: -8,
    boxShadow: "0 12px 24px rgba(0, 0, 0, 0.15)",
    transition: { duration: 0.3 },
  },
};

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
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: easeOut }}
        className="border-b border-border bg-zinc-50 dark:bg-card"
      >
        <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
          <motion.h1
            {...fadeInUp}
            className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
          >
            {t("complexityTypes.title")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: easeOut }}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            {t("complexityTypes.subtitle")}
          </motion.p>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
        {/* Introduction */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12"
        >
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-4 text-2xl font-semibold text-foreground"
          >
            {t("complexityTypes.whatYouNeedToKnow")}
          </motion.h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            {[0, 1, 2].map((idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                {t(`complexityTypes.intro${idx + 1}`)}
              </motion.p>
            ))}
          </div>
        </motion.section>

        {/* Big O Explanation */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12"
        >
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-4 text-2xl font-semibold text-foreground"
          >
            {t("complexityTypes.bestTitle")}
          </motion.h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            {[1, 2].map((idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: (idx - 1) * 0.1 }}
                viewport={{ once: true }}
              >
                {t(`complexityTypes.best${idx}`)}
              </motion.p>
            ))}
          </div>
        </motion.section>

        {/* How it works */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12"
        >
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-4 text-2xl font-semibold text-foreground"
          >
            {t("complexityTypes.howItWorksTitle")}
          </motion.h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              {t("complexityTypes.howItWorks1")}
            </motion.p>
            <motion.ul
              className="ml-6 list-disc space-y-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <motion.li
                initial={{ opacity: 0, x: -5 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
                viewport={{ once: true }}
              >
                <strong>O</strong> {t("complexityTypes.howItWorksO")}
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -5 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                <strong>n</strong> {t("complexityTypes.howItWorksN")}
              </motion.li>
            </motion.ul>
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              viewport={{ once: true }}
            >
              {t("complexityTypes.howItWorks2")}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              {t("complexityTypes.howItWorks3")}
            </motion.p>
          </div>
        </motion.section>

        {/* Complexity Types */}
        <motion.section
          className="mb-12"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2
            {...fadeInUp}
            className="mb-6 text-2xl font-semibold text-foreground"
          >
            {t("complexityTypes.typesTitle")}
          </motion.h2>
          <div className="space-y-6">
            {complexities.map((complexity) => (
              <motion.div
                key={complexity.name}
                variants={cardVariant}
                className={`rounded-lg border p-6 ${complexity.bgColor}`}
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
                      <motion.li
                        key={idx}
                        className="text-sm text-muted-foreground"
                        initial={{ opacity: 0, x: -5 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        viewport={{ once: true }}
                      >
                        {example}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Image
                src={"/Big-O-Chart.png"}
                width={650}
                height={400}
                alt="Big O Chart"
                quality={100}
                priority
              />
            </motion.div>
          </div>
        </motion.section>

        {/* Best Practices */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12"
        >
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-4 text-2xl font-semibold text-foreground"
          >
            {t("complexityTypes.commonAlgorithmsTitle")}
          </motion.h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            {[1, 2].map((idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: (idx - 1) * 0.1 }}
                viewport={{ once: true }}
              >
                {t(`complexityTypes.commonAlgorithms${idx}`)}
              </motion.p>
            ))}
            <motion.ul
              className="ml-6 list-disc space-y-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.li
                initial={{ opacity: 0, x: -5 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 }}
                viewport={{ once: true }}
              >
                <strong>Quick Sort</strong>: {t("complexityTypes.quickSort")}
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -5 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
              >
                <strong>Heap Sort</strong>: {t("complexityTypes.heapSort")}
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -5 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 }}
                viewport={{ once: true }}
              >
                <strong>Merge Sort</strong>: {t("complexityTypes.mergeSort")}
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -5 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
              >
                <strong>Bubble / Insertion / Selection Sort</strong>:{" "}
                {t("complexityTypes.bubbleSort")}
              </motion.li>
            </motion.ul>
          </div>
        </motion.section>

        {/* Why it matters */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12"
        >
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-4 text-2xl font-semibold text-foreground"
          >
            {t("complexityTypes.whyItMattersTitle")}
          </motion.h2>
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            {[1, 2, 3].map((idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: (idx - 1) * 0.1 }}
                viewport={{ once: true }}
              >
                {t(`complexityTypes.whyItMatters${idx}`)}
              </motion.p>
            ))}
          </div>
        </motion.section>

        {/* Conclusion */}
        <motion.section
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="rounded-lg border border-border bg-muted/30 p-6"
        >
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-3 text-xl font-semibold text-foreground"
          >
            {t("complexityTypes.conclusionTitle")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-base leading-relaxed text-muted-foreground"
          >
            {t("complexityTypes.conclusion")}
          </motion.p>
        </motion.section>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="border-t border-border bg-muted/20"
      >
        <div className="mx-auto max-w-4xl px-6 py-8 sm:px-8 lg:px-12">
          <p className="text-center text-sm text-muted-foreground">
            {t("complexityTypes.footerText")}
          </p>
        </div>
      </motion.footer>
    </article>
  );
}
