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
} from "@/components/ui/sidebar";

const documentationPages = [
  {
    title: "Introdução",
    url: "/getting-started",
    icon: BookOpen,
  },
  {
    title: "Como Funciona",
    url: "/how-it-works",
    icon: Settings,
  },
  {
    title: "Guia do Usuário",
    url: "/user-guide",
    icon: Code2,
  },
  {
    title: "Tipos de Complexidade",
    url: "/complexity-types",
    icon: ChartSpline,
  },
  {
    title: "FAQ",
    url: "/faq",
    icon: HelpCircle,
  },
];

const evaluationPage = {
  title: "Analisador Big O",
  url: "/big-o-analyzer",
  icon: Play,
  description: "Avaliação com abas por linguagem",
};

const aboutPages = [
  {
    title: "Sobre o Projeto",
    url: "/about",
    icon: Info,
  },
  {
    title: "Contato/Suporte",
    url: "/contact",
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
                  <span className="font-semibold text-sm">
                    Analisador Big O
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Descubra a complexidade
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
