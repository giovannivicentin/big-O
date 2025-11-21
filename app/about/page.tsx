"use client";

import { useTranslation } from "@/hooks/use-translation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Target,
  Code2,
  Languages,
  GraduationCap,
  Github,
  CheckCircle2,
  Terminal,
  FileCode,
  Network,
} from "lucide-react";
import FloatingLines from "@/components/floating-lines";

export default function About() {
  const { t } = useTranslation();

  const features = [
    {
      icon: FileCode,
      title: t("about.features.staticAnalysis.title"),
      description: t("about.features.staticAnalysis.description"),
    },
    {
      icon: Languages,
      title: t("about.features.multiLanguage.title"),
      description: t("about.features.multiLanguage.description"),
    },
    {
      icon: GraduationCap,
      title: t("about.features.educational.title"),
      description: t("about.features.educational.description"),
    },
    {
      icon: Github,
      title: t("about.features.openSource.title"),
      description: t("about.features.openSource.description"),
    },
  ];

  const goals = [
    t("about.goals.item1"),
    t("about.goals.item2"),
    t("about.goals.item3"),
    t("about.goals.item4"),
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
            {t("about.title")}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed animate-fade-up animate-once animate-duration-500 animate-delay-200">
            {t("about.subtitle")}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-6 py-12 sm:px-8 lg:px-12">
        {/* Mission Section */}
        <section className="mb-12 animate-fade-up animate-once animate-duration-500 animate-delay-300">
          <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Target className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl">
                  {t("about.mission.title")}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-base leading-relaxed text-foreground">
                {t("about.mission.description")}
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Features Section */}
        <section className="mb-12 animate-fade-up animate-once animate-duration-500 animate-delay-[400ms]">
          <h2 className="mb-6 text-2xl font-semibold text-foreground">
            {t("about.features.title")}
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="transition-all hover:shadow-lg hover:-translate-y-2 duration-300 ease-out animate-fade-up animate-once animate-duration-500"
                  style={{ animationDelay: `${500 + index * 100}ms` }}
                >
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

        {/* Technology Section */}
        <section className="mb-12 animate-fade-up animate-once animate-duration-500">
          <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Code2 className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl">
                  {t("about.technology.title")}
                </CardTitle>
              </div>
              <CardDescription>
                {t("about.technology.description")}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Badge variant="outline" className="mb-2">
                    {t("about.technology.stack")}
                  </Badge>
                  <div className="space-y-2 text-sm text-foreground">
                    <div className="flex items-start gap-2">
                      <Terminal className="h-4 w-4 mt-0.5 text-primary" />
                      <span>{t("about.technology.frontend")}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Network className="h-4 w-4 mt-0.5 text-primary" />
                      <span>{t("about.technology.analysis")}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <FileCode className="h-4 w-4 mt-0.5 text-primary" />
                      <span>{t("about.technology.editor")}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Goals Section */}
        <section className="mb-12 animate-fade-up animate-once animate-duration-500">
          <h2 className="mb-6 text-2xl font-semibold text-foreground">
            {t("about.goals.title")}
          </h2>
          <Card className="hover:-translate-y-2 hover:shadow-lg transition-all duration-300 ease-out">
            <CardContent className="pt-6">
              <ul className="space-y-3">
                {goals.map((goal, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 animate-fade-right animate-once animate-duration-500"
                    style={{ animationDelay: `${100 + index * 100}ms` }}
                  >
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-base text-foreground">{goal}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>
      </main>
    </article>
  );
}
