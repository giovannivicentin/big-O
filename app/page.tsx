import { ModeToggle } from "@/components/mode-toggle";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-between p-4 font-[family-name:var(--font-geist-sans)]">
      <header className="flex w-full justify-between items-center">
        header
        <nav aria-label="Main navigation"></nav>
        <ModeToggle />
      </header>
      <main>
        <h1 className=" font-bold text-center">Big O Notation Visualizer</h1>
        <p>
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
