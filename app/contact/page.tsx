"use client";

import { useTranslation } from "@/hooks/use-translation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import {
  HelpCircle,
  MessageSquare,
  Github,
  Linkedin,
  ArrowRight,
  User,
  Users,
} from "lucide-react";
import FloatingLines from "@/components/FloatingLines";

export default function Contact() {
  const { t } = useTranslation();

  const creators = [
    {
      name: t("contact.creators.giovanni.name"),
      role: t("contact.creators.giovanni.role"),
      linkedin: "https://www.linkedin.com/in/giovannivicentin/",
      github: "https://github.com/giovannivicentin",
      picture: "https://github.com/giovannivicentin.png",
    },
    {
      name: t("contact.creators.felipe.name"),
      role: t("contact.creators.felipe.role"),
      linkedin: "https://www.linkedin.com/in/felipedestro/",
      github: "https://github.com/felipedestroo",
      picture: "https://github.com/felipedestroo.png",
    },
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
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-12">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl animate-fade-up animate-once animate-duration-500 animate-delay-100">
              {t("contact.title")}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed animate-fade-up animate-once animate-duration-500 animate-delay-200">
              {t("contact.subtitle")}
            </p>
            <p className="mt-4 text-base text-muted-foreground animate-fade-up animate-once animate-duration-500 animate-delay-300">
              {t("contact.description")}
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-6 py-12 sm:px-8 lg:px-12">
        {/* Creators Section */}
        <section className="mb-12 animate-fade-up animate-once animate-duration-500 animate-delay-[400ms]">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 animate-zoom-in animate-once animate-duration-500 animate-delay-500">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-2">
              {t("contact.creators.title")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t("contact.creators.description")}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {creators.map((creator, index) => (
              <Card
                key={index}
                className="transition-all hover:shadow-lg hover:border-primary/20 hover:-translate-y-2 duration-300 ease-out animate-fade-up animate-once animate-duration-500"
                style={{ animationDelay: `${600 + index * 150}ms` }}
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 relative h-20 w-20 overflow-hidden rounded-full border-2 border-primary/20">
                    <Image
                      src={creator.picture}
                      alt={`${creator.name}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardTitle className="text-xl">{creator.name}</CardTitle>
                  <CardDescription className="text-base">
                    {creator.role}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-3">
                    <Button
                      asChild
                      variant="outline"
                      className="w-full group hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <a
                        href={creator.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2"
                      >
                        <Linkedin className="h-4 w-4" />
                        {t("contact.creators.linkedin")}
                        <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="w-full group hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <a
                        href={creator.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2"
                      >
                        <Github className="h-4 w-4" />
                        {t("contact.creators.github")}
                        <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Support & Resources Section */}
        <section className="animate-fade-up animate-once animate-duration-500">
          <div className="grid gap-6 md:grid-cols-3">
            {/* Support Card */}
            <Card className="transition-all hover:shadow-lg hover:border-primary/20 hover:-translate-y-2 duration-300 ease-out animate-fade-up animate-once animate-duration-500 animate-delay-100">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <HelpCircle className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">
                    {t("contact.support.title")}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4 text-sm">
                  {t("contact.support.description")}
                </CardDescription>
                <Button asChild variant="outline" className="w-full group">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2"
                  >
                    <Github className="h-4 w-4" />
                    {t("contact.support.githubLink")}
                    <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* FAQ Card */}
            <Card className="transition-all hover:shadow-lg hover:border-primary/20 hover:-translate-y-2 duration-300 ease-out animate-fade-up animate-once animate-duration-500 animate-delay-200">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <MessageSquare className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">
                    {t("contact.faq.title")}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4 text-sm">
                  {t("contact.faq.description")}
                </CardDescription>
                <Button asChild variant="outline" className="w-full group">
                  <Link href="/faq" className="inline-flex items-center gap-2">
                    {t("contact.faq.link")}
                    <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Community Card */}
            <Card className="transition-all hover:shadow-lg hover:border-primary/20 hover:-translate-y-2 duration-300 ease-out animate-fade-up animate-once animate-duration-500 animate-delay-300">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Github className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">
                    {t("contact.community.title")}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4 text-sm">
                  {t("contact.community.description")}
                </CardDescription>
                <div className="space-y-2">
                  <p className="text-sm text-foreground font-medium">
                    {t("contact.community.contribute")}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t("contact.community.contributeDescription")}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </article>
  );
}
