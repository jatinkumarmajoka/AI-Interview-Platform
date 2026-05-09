import Link from "next/link";
import { GitBranch, Mail, Sparkles } from "lucide-react";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="hidden items-center justify-center bg-[color:var(--surface-low)] p-16 lg:flex">
        <div className="max-w-lg">
          <div className="mb-8 flex aspect-square items-center justify-center rounded-3xl bg-gradient-to-br from-[color:var(--primary)]/20 to-[color:var(--secondary)]/20">
            <Sparkles size={110} className="text-[color:var(--primary)]" />
          </div>
          <p className="border-l-2 border-[color:var(--primary)] pl-6 font-display text-2xl font-semibold italic text-[color:var(--muted)]">
            Build interview confidence through structured, company-specific practice.
          </p>
        </div>
      </section>
      <section className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Link href="/" className="font-display text-2xl font-black text-gradient">Aether Intelligence</Link>
          <h1 className="mt-8 font-display text-4xl font-black">Master your next chapter.</h1>
          <p className="mt-2 text-[color:var(--muted)]">Demo auth screen for the MVP shell.</p>
          <form className="mt-8 space-y-4">
            <input className="w-full rounded-xl border border-[color:var(--outline)]/35 bg-[color:var(--surface)] px-4 py-3 outline-none" placeholder="name@example.com" />
            <input className="w-full rounded-xl border border-[color:var(--outline)]/35 bg-[color:var(--surface)] px-4 py-3 outline-none" placeholder="Password" type="password" />
            <Link href="/dashboard" className="block rounded-xl bg-[color:var(--primary)] px-6 py-4 text-center font-black text-white">Sign In</Link>
          </form>
          <div className="my-6 flex items-center gap-4 text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">
            <span className="h-px flex-1 bg-[color:var(--outline)]/35" /> or continue with <span className="h-px flex-1 bg-[color:var(--outline)]/35" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 rounded-xl border border-[color:var(--outline)]/35 py-3 font-bold"><Mail size={18} /> Google</button>
            <button className="flex items-center justify-center gap-2 rounded-xl border border-[color:var(--outline)]/35 py-3 font-bold"><GitBranch size={18} /> GitHub</button>
          </div>
        </div>
      </section>
    </main>
  );
}
