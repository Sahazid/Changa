"use client";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

/** Sticky top navigation. Brand name: Changa. */
export function Navbar() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    
    <header className="sticky top-0 z-30 border-b border-line bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-5 py-3.5">
        <div className="font-display text-2xl font-extrabold leading-none tracking-[-0.03em]">
         <Link href="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>  CHANGA<span className="text-accent">.</span> </Link>
        </div>
        <nav className="hidden flex-wrap gap-0.5 md:flex">
          {[
            ["Flavours", "flavours"],
            ["The can, in motion", "journey"],
            ["Why Changa", "why"],
            ["Inside the can", "inside"],
          ].map(([label, id]) => (
            <button
            key={id}
            type="button"
            onClick={() => scrollTo(id)}
            className="rounded-lg px-3 py-2 text-[13.5px] font-semibold text-muted transition hover:bg-ink/5 hover:text-ink"
            >
              {label}
            </button>
          ))}
        </nav>
          <ThemeToggle />
        <button
          type="button"
          onClick={() => scrollTo("flavours")}
          className="min-h-11 rounded-[10px] border border-ink bg-ink px-4 text-[13.5px] font-bold text-cream transition hover:border-accent hover:bg-accent hover:text-white"
        >
          Try it in 3D
        </button>
      </div>
    </header>
  );
}
