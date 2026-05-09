"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("aether.theme");
    const initial = stored ? stored === "dark" : false;
    setDark(initial);
    document.documentElement.dataset.theme = initial ? "dark" : "light";
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    window.localStorage.setItem("aether.theme", next ? "dark" : "light");
    document.documentElement.dataset.theme = next ? "dark" : "light";
  }

  return (
    <button
      onClick={toggle}
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[color:var(--outline)]/40 bg-[color:var(--surface)] text-[color:var(--muted)] transition hover:text-[color:var(--primary)]",
        className
      )}
      aria-label="Toggle theme"
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
