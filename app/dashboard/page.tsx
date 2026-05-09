"use client";

import Link from "next/link";
import { ArrowRight, Code2, FileText, Mic, PlusCircle, Rocket, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Badge, Card } from "@/components/ui";
import { getSessions, getUsage } from "@/lib/client-store";
import { quotaLimit } from "@/lib/demo-data";
import type { InterviewSession } from "@/lib/types";

export default function DashboardPage() {
  const [sessions, setSessions] = useState<InterviewSession[]>([]);
  const [usage, setUsage] = useState(0);

  useEffect(() => {
    setSessions(getSessions());
    setUsage(getUsage());
  }, []);

  const latest = sessions[0];

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-10">
        <section className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-5xl font-black tracking-tight">Welcome back, Alex.</h2>
            <p className="mt-3 text-lg text-[color:var(--muted)]">
              Your Gemini interview generation usage is <span className="font-black text-[color:var(--primary)]">{usage}/{quotaLimit}</span>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/analytics" className="rounded-xl border border-[color:var(--outline)]/35 px-5 py-3 font-bold">View Analytics</Link>
            <Link href="/new-prep" className="rounded-xl bg-[color:var(--primary)] px-5 py-3 font-bold text-white">Start Daily Goal</Link>
          </div>
        </section>

        <section className="mb-8 grid gap-5 md:grid-cols-4">
          <Metric label="Readiness Score" value={`${latest?.readinessScore ?? 82}%`} note="+5% this week" />
          <Metric label="Prep Sessions" value={String(sessions.length)} note="Saved locally" />
          <Metric label="Coding Accuracy" value="94%" note="Demo benchmark" />
          <Metric label="Weak Area" value={latest?.weakAreas[0] ?? "System Design"} note="Focus recommended" danger />
        </section>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <Card className="relative overflow-hidden p-8">
              <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-[color:var(--primary)]/10 blur-3xl" />
              <div className="relative z-10 max-w-2xl">
                <Badge>Resume Preparation</Badge>
                <h3 className="mt-5 font-display text-3xl font-black">
                  {latest ? `Continue Session: ${latest.input.company} ${latest.input.jobTitle}` : "Create your first targeted prep session"}
                </h3>
                <p className="mt-3 text-[color:var(--muted)]">
                  Generate company-specific technical, behavioral, coding, and resume questions in one focused workspace.
                </p>
                <Link
                  href={latest ? `/interview/${latest.id}` : "/new-prep"}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[color:var(--primary)] px-6 py-3 font-black text-white"
                >
                  Launch Studio <ArrowRight size={18} />
                </Link>
              </div>
              <Rocket className="absolute bottom-8 right-10 hidden text-[color:var(--primary)]/30 md:block" size={140} />
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
              <Link href="/new-prep">
                <Card className="h-full border-dashed transition hover:border-[color:var(--primary)]/60">
                  <PlusCircle className="mb-5 text-[color:var(--primary)]" />
                  <h4 className="font-display text-2xl font-black">Create New Prep</h4>
                  <p className="mt-2 text-sm text-[color:var(--muted)]">Company, JD, resume, stack, level, and target date.</p>
                </Card>
              </Link>
              <Card>
                <div className="mb-6 flex items-center justify-between">
                  <h4 className="font-black text-[color:var(--muted)]">Performance History</h4>
                  <TrendingUp className="text-[color:var(--primary)]" size={18} />
                </div>
                <div className="flex h-36 items-end gap-2">
                  {[40, 55, 30, 65, 80, 45, 90].map((height, index) => (
                    <div key={index} className="flex-1 rounded-t bg-[color:var(--primary)]/25" style={{ height: `${height}%` }} />
                  ))}
                </div>
              </Card>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <Card>
              <h4 className="mb-5 font-display text-xl font-black">Recent Activity</h4>
              <Activity icon={<Code2 size={18} />} title="Solved hash map challenge" meta="98th percentile demo run" />
              <Activity icon={<Mic size={18} />} title="Mock Session shell opened" meta="Behavioral practice" />
              <Activity icon={<FileText size={18} />} title="Resume Analyzer ready" meta="ATS suggestions enabled" />
            </Card>

            <Card>
              <div className="mb-5 flex items-center justify-between">
                <h4 className="font-display text-xl font-black">Recommended</h4>
                <Badge tone="danger">Focus</Badge>
              </div>
              <p className="mb-4 text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">For System Design</p>
              <div className="space-y-4">
                <Resource title="Scaling Microservices: Practical Patterns" type="15 min read" />
                <Resource title="Load Balancing 101: Failure Modes" type="Video case study" />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function Metric({ label, value, note, danger }: { label: string; value: string; note: string; danger?: boolean }) {
  return (
    <Card>
      <p className="text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">{label}</p>
      <p className={`mt-3 font-display text-4xl font-black ${danger ? "text-[color:var(--danger)]" : "text-[color:var(--primary)]"}`}>{value}</p>
      <p className="mt-2 text-sm text-[color:var(--muted)]">{note}</p>
    </Card>
  );
}

function Activity({ icon, title, meta }: { icon: React.ReactNode; title: string; meta: string }) {
  return (
    <div className="flex gap-3 border-b border-[color:var(--outline)]/10 py-4 last:border-b-0">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[color:var(--primary)]/10 text-[color:var(--primary)]">{icon}</div>
      <div className="min-w-0">
        <p className="truncate font-bold">{title}</p>
        <p className="text-xs text-[color:var(--muted)]">{meta}</p>
      </div>
    </div>
  );
}

function Resource({ title, type }: { title: string; type: string }) {
  return (
    <div className="rounded-xl border border-[color:var(--outline)]/20 bg-[color:var(--surface-low)]/50 p-4">
      <p className="font-bold">{title}</p>
      <p className="mt-1 text-xs text-[color:var(--muted)]">{type}</p>
    </div>
  );
}
