import Link from "next/link";
import { Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/theme";

export function MarketingNav() {
  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-[color:var(--outline)]/15 bg-[color:var(--background)]/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Link href="/" className="font-display text-xl font-black text-gradient">
          Aether Intelligence
        </Link>
        <div className="hidden items-center gap-8 text-sm font-semibold text-[color:var(--muted)] md:flex">
          <a href="#features" className="hover:text-[color:var(--primary)]">Features</a>
          <a href="#how" className="hover:text-[color:var(--primary)]">Method</a>
          <a href="#roadmap" className="hover:text-[color:var(--primary)]">Roadmap</a>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/login" className="hidden text-sm font-semibold text-[color:var(--muted)] hover:text-[color:var(--primary)] sm:block">
            Login
          </Link>
          <Link
            href="/new-prep"
            className="inline-flex items-center gap-2 rounded-lg bg-[color:var(--primary)] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-500/15"
          >
            <Sparkles size={16} />
            Start Free
          </Link>
        </div>
      </div>
    </nav>
  );
}
