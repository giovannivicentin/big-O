import { ModeToggle } from "@/components/mode-toggle";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function Home() {
  return (
    <div className="p-2 font-[family-name:var(--font-geist-sans)]">
      <header className="flex w-full justify-between items-center">
        <SidebarTrigger />
        <ModeToggle />
      </header>
      <main>
        <h1 className="text-3xl font-bold text-center">
          Big O Notation Visualizer
        </h1>
        <p className="text-muted-foreground">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Incidunt
          quibusdam, exercitationem voluptatum explicabo sunt iure! In quibusdam
          neque reprehenderit perspiciatis beatae iure, sit inventore ipsam
          fugiat et temporibus fugit libero.
        </p>
      </main>
      <footer>footer</footer>
    </div>
  );
}
