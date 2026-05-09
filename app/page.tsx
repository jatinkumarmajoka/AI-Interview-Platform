import Link from "next/link";
import { ArrowRight, BookOpen, Code2, FileText, Mic, SearchCheck, ShieldCheck, Sparkles } from "lucide-react";
import { MarketingNav } from "@/components/marketing-nav";
import { Badge, Card } from "@/components/ui";

const features = [
  {
    icon: SearchCheck,
    title: "Company-Specific Prep",
    text: "Generate targeted rounds, likely questions, and role-specific focus areas from company, JD, resume, and stack."
  },
  {
    icon: FileText,
    title: "Resume + JD Intelligence",
    text: "Map your project history against the target role and surface the exact stories interviewers will probe."
  },
  {
    icon: Code2,
    title: "Coding Round Generator",
    text: "Practice DSA-style questions with constraints, brute force, optimized solution, complexity, and edge cases."
  },
  {
    icon: Mic,
    title: "Mock Interview Shell",
    text: "A polished practice surface for behavioral and technical mock flows, ready for voice integration later."
  }
];

export default function LandingPage() {
  return (
    <div>
      <MarketingNav />
      <main className="pt-16">
        <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1fr_0.92fr]">
          <div>
            <Badge>Gemini MVP now live</Badge>
            <h1 className="mt-7 max-w-4xl font-display text-5xl font-black leading-[1.02] tracking-tight text-[color:var(--text)] md:text-7xl">
              Crack your next interview with <span className="text-gradient">AI-generated</span> company-specific preparation.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[color:var(--muted)]">
              Aether analyzes your target company, job description, resume, level, and tech stack to create a focused interview preparation pack.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/new-prep" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[color:var(--primary)] px-8 py-4 font-black text-white shadow-xl shadow-blue-500/20">
                Start Free <ArrowRight size={18} />
              </Link>
              <Link href="/dashboard" className="inline-flex items-center justify-center rounded-xl border border-[color:var(--outline)]/35 bg-[color:var(--surface)] px-8 py-4 font-black text-[color:var(--text)]">
                Open Dashboard
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-[color:var(--primary)]/30 to-[color:var(--secondary)]/20 blur-2xl" />
            <div className="card relative overflow-hidden rounded-3xl p-4">
              <div className="mb-4 flex h-10 items-center gap-2 rounded-xl bg-[color:var(--surface-high)]/60 px-4">
                <span className="h-3 w-3 rounded-full bg-red-400/60" />
                <span className="h-3 w-3 rounded-full bg-amber-400/60" />
                <span className="h-3 w-3 rounded-full bg-green-400/60" />
                <span className="ml-3 text-xs font-bold text-[color:var(--muted)]">Interview Prep Studio</span>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="p-5">
                  <p className="text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">Readiness</p>
                  <p className="mt-3 font-display text-5xl font-black text-[color:var(--primary)]">82</p>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-[color:var(--surface-high)]">
                    <div className="h-full w-[82%] rounded-full bg-[color:var(--primary)]" />
                  </div>
                </Card>
                <Card className="p-5">
                  <p className="text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">Weak Area</p>
                  <p className="mt-4 text-xl font-black">System Design</p>
                  <p className="mt-2 text-sm text-[color:var(--muted)]">Needs 2 more focused sessions.</p>
                </Card>
                <Card className="md:col-span-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[color:var(--primary)]/10 text-[color:var(--primary)]">
                      <Sparkles />
                    </div>
                    <div>
                      <p className="font-black">Google Backend Prep</p>
                      <p className="text-sm text-[color:var(--muted)]">45 targeted questions, 1 coding challenge, 5-day roadmap.</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl px-5 py-24">
          <div className="mb-12 max-w-2xl">
            <p className="text-sm font-black uppercase tracking-widest text-[color:var(--primary)]">Precision Engineering</p>
            <h2 className="mt-3 font-display text-4xl font-black">The MVP is narrow, but it is built like a real product.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="min-h-64">
                <feature.icon className="mb-8 text-[color:var(--primary)]" size={34} />
                <h3 className="font-display text-2xl font-black">{feature.title}</h3>
                <p className="mt-4 text-sm leading-6 text-[color:var(--muted)]">{feature.text}</p>
              </Card>
            ))}
          </div>
        </section>

        <section id="how" className="bg-[color:var(--surface-low)]/70 px-5 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <p className="text-sm font-black uppercase tracking-widest text-[color:var(--secondary)]">Methodology</p>
              <h2 className="mt-3 font-display text-4xl font-black">Input, generate, practice, improve.</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-5">
              {["Target role", "Resume + JD", "Gemini analysis", "Prep pack", "Practice loop"].map((step, index) => (
                <Card key={step} className="text-center">
                  <div className="mx-auto mb-5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[color:var(--primary)] font-black text-[color:var(--primary)]">
                    {index + 1}
                  </div>
                  <p className="font-black">{step}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="roadmap" className="mx-auto max-w-5xl px-5 py-24 text-center">
          <BookOpen className="mx-auto mb-6 text-[color:var(--primary)]" size={40} />
          <h2 className="font-display text-4xl font-black">Free now. Subscriptions later.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-[color:var(--muted)]">
            This version intentionally ships without payments. Each account gets 4 Gemini generations, then the app shows a launch-waitlist style limit message.
          </p>
          <Link href="/new-prep" className="mt-8 inline-flex rounded-xl bg-[color:var(--primary)] px-8 py-4 font-black text-white">
            Generate First Prep Pack
          </Link>
        </section>
      </main>
    </div>
  );
}
