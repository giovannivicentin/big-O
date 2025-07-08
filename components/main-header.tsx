import { ModeToggle } from "./mode-toggle";
import { SidebarTrigger } from "./ui/sidebar";
import { CirclePlay } from 'lucide-react';

import { Button } from "@/components/ui/button";

export function Header() {
  return(
    <header className="flex w-full justify-between mx-2 mt-2">
      <SidebarTrigger />
      <div className="flex gap-2">
        <Button variant="outline" size="icon">
          <CirclePlay className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-100 dark:-rotate-0"/>
        </Button>
        <ModeToggle />
      </div>
    </header>
  ) 
}
