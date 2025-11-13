"use client";

import { ModeToggle } from "./mode-toggle";
import { SidebarTrigger } from "./ui/sidebar";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();
  const isAnalyzerPage = pathname?.startsWith("/big-o-analyzer");

  return (
    <header className="flex justify-between mx-2 mt-2">
      <SidebarTrigger />
      <div className="flex gap-2 pb-1">
        {!isAnalyzerPage && (
          <Button asChild className="cursor-pointer">
            <Link href="/big-o-analyzer" className="flex items-center">
              <span className="font-bold text-secondary">Analisar</span>
              <Sparkles className="text-secondary" strokeWidth={2} size={32} />
            </Link>
          </Button>
        )}
        <ModeToggle />
      </div>
    </header>
  );
}
