import { ModeToggle } from "./mode-toggle";
import { SidebarTrigger } from "./ui/sidebar";
import { CirclePlay, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Header() {
  return (
    <header className="flex justify-between mx-2 mt-2">
      <SidebarTrigger />
      <div className="flex gap-2">
        <Button asChild className="cursor-pointer">
          <Link href="/big-o-analyzer" className="flex items-center">
            <span className="font-bold text-secondary">Analisar</span>
            <Sparkles className="text-secondary" strokeWidth={2} size={32} />
          </Link>
        </Button>
        <ModeToggle />
      </div>
    </header>
  );
}
