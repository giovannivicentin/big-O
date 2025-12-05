import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/contexts/language-context";
import "./globals.css";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Header } from "@/components/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.big-o.giovannivicentin.com/"),
  title: {
    default: "Big O Analyzer - Analise a Complexidade de Algoritmos",
    template: "%s | Big O Analyzer",
  },
  description:
    "Uma ferramenta poderosa para analisar a complexidade de tempo de algoritmos em JavaScript, Python e Java. Entenda a notação Big O, receba feedback instantâneo e otimize seu código com explicações detalhadas.",
  keywords: [
    "Notação Big O",
    "complexidade de algoritmo",
    "análise de complexidade",
    "analisador de código",
    "otimização de algoritmo",
    "educação em programação",
    "ciência da computação",
    "estruturas de dados",
    "Big O notation",
    "time complexity analyzer",
    "JavaScript complexity",
    "Python complexity",
    "Java complexity",
    "Big O calculator",
    "code performance",
    "algorithm efficiency",
  ],
  authors: [{ name: "Big O Analyzer Team" }],
  creator: "Big O Analyzer",
  publisher: "Big O Analyzer",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    alternateLocale: ["en_US"],
    url: "/",
    siteName: "Big O Analyzer",
    title: "Big O Analyzer - Analise a Complexidade de Algoritmos",
    description:
      "Uma ferramenta poderosa para analisar a complexidade de tempo de algoritmos em JavaScript, Python e Java. Entenda a notação Big O e otimize seu código.",
    images: [
      {
        url: "/preview.png",
        width: 1200,
        height: 630,
        alt: "Big O Analyzer - Ferramenta de Análise de Complexidade",
      },
      {
        url: "/preview-16-9.png",
        width: 1920,
        height: 1080,
        alt: "Big O Analyzer - Ferramenta de Análise de Complexidade",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Big O Analyzer - Analise a Complexidade de Algoritmos",
    description:
      "Uma ferramenta poderosa para analisar a complexidade de tempo de algoritmos em JavaScript, Python e Java. Entenda a notação Big O e otimize seu código.",
    images: "/preview.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
    languages: {
      "pt-BR": "/",
      "en-US": "/en",
    },
  },
  category: "Technology",
  classification: "Web Application",
  other: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "Big O Analyzer",
    "application-name": "Big O Analyzer",
    "mobile-web-app-capable": "yes",
    "theme-color": "#10b981",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LanguageProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <SidebarProvider>
              <AppSidebar />

              <div className="flex-1 overflow-auto">
                <Header />
                <main>{children}</main>
              </div>
            </SidebarProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
