import {
  BookOpen,
  HelpCircle,
  Settings,
  Code2,
  Info,
  MessageCircle,
  Play,
  ChartSpline,
} from "lucide-react";
import Link from "next/link";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar";

// Páginas de documentação (conteúdo em português)
const documentationPages = [
  {
    title: "Introdução",
    url: "/docs/getting-started",
    icon: BookOpen,
  },
  {
    title: "Como Funciona",
    url: "/docs/how-it-works",
    icon: Settings,
  },
  {
    title: "Guia do Usuário",
    url: "/docs/user-guide",
    icon: Code2,
  },
  {
    title: "Tipos de Complexidade",
    url: "/docs/complexity-types",
    icon: ChartSpline,
  },
  {
    title: "FAQ",
    url: "/docs/faq",
    icon: HelpCircle,
  },
];

// Página de avaliação
const evaluationPage = {
  title: "Big O Analyzer",
  url: "/big-o-analyzer",
  icon: Play,
  description: "Avaliação com abas por linguagem",
};

// Páginas sobre o projeto
const aboutPages = [
  {
    title: "Sobre o Projeto",
    url: "/project",
    icon: Info,
  },
  {
    title: "Contato/Suporte",
    url: "/about",
    icon: MessageCircle,
  },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-white">
                  <ChartSpline className="size-4" />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="font-semibold text-sm">Big O Analyzer</span>
                  <span className="text-xs text-muted-foreground">
                    TCC Project
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="gap-0">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-medium text-sidebar-foreground/70">
            Documentação
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {documentationPages.map((page) => (
                <SidebarMenuItem key={page.title}>
                  <SidebarMenuButton asChild>
                    <Link href={page.url}>
                      <page.icon className="size-4" />
                      <span>{page.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-medium text-sidebar-foreground/70">
            Aplicação
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip={evaluationPage.description}>
                  <Link href={evaluationPage.url}>
                    <evaluationPage.icon className="size-4" />
                    <span>{evaluationPage.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-medium text-sidebar-foreground/70">
            Sobre
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {aboutPages.map((page) => (
                <SidebarMenuItem key={page.title}>
                  <SidebarMenuButton asChild>
                    <Link href={page.url}>
                      <page.icon className="size-4" />
                      <span>{page.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
