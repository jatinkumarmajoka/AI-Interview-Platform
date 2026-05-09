import { cn } from "@/lib/utils";

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("card rounded-xl p-6", className)}>{children}</div>;
}

export function Badge({ children, tone = "primary" }: { children: React.ReactNode; tone?: "primary" | "secondary" | "danger" | "neutral" }) {
  const tones = {
    primary: "bg-[color:var(--primary)]/10 text-[color:var(--primary)] border-[color:var(--primary)]/20",
    secondary: "bg-[color:var(--secondary)]/10 text-[color:var(--secondary)] border-[color:var(--secondary)]/20",
    danger: "bg-[color:var(--danger)]/10 text-[color:var(--danger)] border-[color:var(--danger)]/20",
    neutral: "bg-[color:var(--surface-high)] text-[color:var(--muted)] border-[color:var(--outline)]/20"
  };
  return <span className={cn("inline-flex rounded-full border px-3 py-1 text-xs font-black uppercase tracking-wide", tones[tone])}>{children}</span>;
}

export function ButtonLink({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "ghost" }) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-black transition active:scale-[0.98]",
        variant === "primary"
          ? "bg-[color:var(--primary)] text-white shadow-lg shadow-blue-500/15"
          : "border border-[color:var(--outline)]/35 bg-[color:var(--surface)] text-[color:var(--text)] hover:bg-[color:var(--surface-low)]"
      )}
    >
      {children}
    </a>
  );
}
