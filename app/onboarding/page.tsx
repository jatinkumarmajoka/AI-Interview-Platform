import Link from "next/link";
import { Code2, Layers, User, Workflow } from "lucide-react";
import { Card } from "@/components/ui";

export default function OnboardingPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-20">
      <div className="w-full max-w-2xl">
        <div className="mb-8 text-center">
          <Link href="/" className="font-display text-2xl font-black text-gradient">Aether Intelligence</Link>
          <p className="mt-6 text-sm font-black uppercase tracking-widest text-[color:var(--primary)]">Step 01 of 03</p>
          <h1 className="mt-2 font-display text-4xl font-black">Personalize your journey</h1>
        </div>
        <Card>
          <div className="mb-6 h-2 overflow-hidden rounded-full bg-[color:var(--surface-high)]">
            <div className="h-full w-1/3 rounded-full bg-[color:var(--primary)]" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <input className="rounded-xl border border-[color:var(--outline)]/35 bg-[color:var(--surface)] px-4 py-3" placeholder="Full name" />
            <select className="rounded-xl border border-[color:var(--outline)]/35 bg-[color:var(--surface)] px-4 py-3">
              <option>Software Engineer</option>
              <option>Frontend Developer</option>
              <option>Backend Developer</option>
            </select>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 opacity-70">
            {[[Code2, "DSA"], [Layers, "Systems"], [Workflow, "Frontend"]].map(([Icon, label]) => {
              const RealIcon = Icon as typeof User;
              return (
                <div key={label as string} className="rounded-xl border border-[color:var(--outline)]/25 p-4 text-center">
                  <RealIcon className="mx-auto mb-2 text-[color:var(--primary)]" />
                  <p className="font-bold">{label as string}</p>
                </div>
              );
            })}
          </div>
          <Link href="/dashboard" className="mt-8 block rounded-xl bg-[color:var(--primary)] px-6 py-4 text-center font-black text-white">Continue</Link>
        </Card>
      </div>
    </main>
  );
}
