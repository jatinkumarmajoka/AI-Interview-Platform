"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  Code2,
  FileText,
  HelpCircle,
  LayoutDashboard,
  Mic,
  PlusCircle,
  Search,
  Settings,
  Sparkles,
  Bell
} from "lucide-react";
import { ThemeToggle } from "@/components/theme";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "New Prep", href: "/new-prep", icon: PlusCircle },
  { label: "Mock Interview", href: "/mock-interview", icon: Mic },
  { label: "Coding", href: "/coding", icon: Code2 },
  { label: "Resume Analyzer", href: "/resume-analyzer", icon: FileText },
  { label: "Resources", href: "/resources", icon: BookOpen },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--text)]">
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-72 flex-col border-r border-[color:var(--outline)]/20 bg-[color:var(--surface-low)] px-4 py-8 lg:flex">
        <Link href="/" className="mb-10 px-3">
          <h1 className="font-display text-2xl font-black text-gradient">Aether Intelligence</h1>
          <p className="text-sm font-medium text-[color:var(--muted)]">AI Interview Engine</p>
        </Link>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-[color:var(--muted)] transition",
                  "hover:bg-[color:var(--surface-high)]/55 hover:text-[color:var(--text)]",
                  active && "border-l-2 border-[color:var(--primary)] bg-[color:var(--primary)]/10 text-[color:var(--primary)]"
                )}
              >
                <item.icon size={19} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="rounded-xl border border-[color:var(--primary)]/20 bg-[color:var(--primary)]/10 p-4">
          <div className="mb-3 flex items-center gap-2 text-[color:var(--primary)]">
            <Sparkles size={18} />
            <p className="text-sm font-black">Free MVP</p>
          </div>
          <p className="mb-4 text-xs leading-relaxed text-[color:var(--muted)]">
            Gemini generations are limited to 4 per account while subscriptions are disabled.
          </p>
          <Link
            href="/new-prep"
            className="block rounded-lg bg-[color:var(--primary)] px-4 py-2 text-center text-sm font-bold text-white"
          >
            Start Prep
          </Link>
        </div>
      </aside>

      <header className="fixed left-0 right-0 top-0 z-30 flex h-16 items-center justify-between border-b border-[color:var(--outline)]/20 bg-[color:var(--background)]/85 px-4 backdrop-blur lg:left-72 lg:px-10">
        <Link href="/" className="font-display text-lg font-black text-gradient lg:hidden">
          Aether
        </Link>
        <div className="hidden w-full max-w-md items-center rounded-full bg-[color:var(--surface-low)] px-4 py-2 text-[color:var(--muted)] lg:flex">
          <Search size={18} />
          <input
            className="ml-3 w-full border-0 bg-transparent text-sm outline-none placeholder:text-[color:var(--muted)]"
            placeholder="Search sessions, topics, or resources..."
          />
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button className="hidden h-10 w-10 items-center justify-center rounded-lg text-[color:var(--muted)] transition hover:text-[color:var(--primary)] sm:flex">
            <Bell size={18} />
          </button>
          <button className="hidden h-10 w-10 items-center justify-center rounded-lg text-[color:var(--muted)] transition hover:text-[color:var(--primary)] sm:flex">
            <HelpCircle size={18} />
          </button>
          <Link href="/login" className="rounded-full bg-[color:var(--surface-high)] px-3 py-2 text-sm font-bold text-[color:var(--text)]">
            Alex
          </Link>
        </div>
      </header>

      <main className="pt-16 lg:ml-72">{children}</main>
    </div>
  );
}
