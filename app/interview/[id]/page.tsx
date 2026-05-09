"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Calendar, CheckCircle2, ExternalLink, Info, Target, TriangleAlert } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Card } from "@/components/ui";
import { getSession } from "@/lib/client-store";
import type { InterviewSession } from "@/lib/types";

export default function InterviewResultPage() {
  const params = useParams<{ id: string }>();
  const [session, setSession] = useState<InterviewSession | null>(null);

  useEffect(() => {
    setSession(getSession(params.id) ?? null);
  }, [params.id]);

  if (!session) {
    return (
      <AppShell>
        <div className="mx-auto max-w-4xl px-5 py-20">
          <Card>
            <h2 className="font-display text-3xl font-black">Session not found</h2>
            <p className="mt-2 text-[color:var(--muted)]">Create a new prep pack or open one from the dashboard.</p>
            <Link href="/new-prep" className="mt-6 inline-block rounded-xl bg-[color:var(--primary)] px-6 py-3 font-black text-white">
              New Prep
            </Link>
          </Card>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-10">
        <div className="mb-8">
          <h2 className="font-display text-4xl font-black">
            Interview Preparation Plan: <span className="text-[color:var(--primary)]">{session.input.company} {session.input.jobTitle}</span>
          </h2>
          <div className="mt-4 flex flex-wrap gap-5 text-sm text-[color:var(--muted)]">
            <span className="inline-flex items-center gap-2"><CheckCircle2 size={17} className="text-[color:var(--secondary)]" /> Status: In Progress</span>
            <span className="inline-flex items-center gap-2"><Target size={17} className="text-[color:var(--primary)]" /> Questions: {session.questions.length}</span>
            <span className="inline-flex items-center gap-2"><Calendar size={17} /> Target Date: {session.input.targetDate}</span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="flex gap-6 overflow-x-auto border-b border-[color:var(--outline)]/20 pb-3 text-sm font-black text-[color:var(--muted)] no-scrollbar">
              {["Company Insights", "Technical Q&A", "Behavioral/HR", "Coding Challenges", "Resume-Specific"].map((tab, index) => (
                <span key={tab} className={index === 1 ? "border-b-2 border-[color:var(--primary)] pb-3 text-[color:var(--primary)]" : "pb-3"}>{tab}</span>
              ))}
            </div>

            <section className="space-y-4">
              {session.questions.map((question) => (
                <Card key={question.id} className="transition hover:border-[color:var(--primary)]/35">
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                    <Badge tone={question.priority === "High" ? "secondary" : "neutral"}>{question.category}</Badge>
                    <Badge tone={question.priority === "High" ? "danger" : "neutral"}>{question.priority} Priority</Badge>
                  </div>
                  <h3 className="font-display text-2xl font-black">{question.question}</h3>
                  <div className="mt-4 flex gap-2 text-sm text-[color:var(--muted)]">
                    <Info size={17} className="mt-0.5 shrink-0" />
                    <p><span className="font-black">Why asked:</span> {question.whyAsked}</p>
                  </div>
                  <details className="mt-5" open={question.priority === "High"}>
                    <summary className="cursor-pointer font-black text-[color:var(--primary)]">Ideal answer</summary>
                    <ul className="mt-3 space-y-2 border-l-2 border-[color:var(--primary)]/25 pl-4 text-sm text-[color:var(--muted)]">
                      {question.idealAnswer.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </details>
                  {question.commonMistake && (
                    <div className="mt-5 flex gap-3 rounded-xl border border-[color:var(--danger)]/20 bg-[color:var(--danger)]/10 p-4 text-sm">
                      <TriangleAlert className="shrink-0 text-[color:var(--danger)]" size={18} />
                      <p><span className="font-black text-[color:var(--danger)]">Common mistake:</span> {question.commonMistake}</p>
                    </div>
                  )}
                </Card>
              ))}
            </section>

            <section className="space-y-4">
              <h3 className="font-display text-3xl font-black">Coding Challenge</h3>
              {session.coding.map((challenge) => (
                <Card key={challenge.id}>
                  <Badge>{challenge.difficulty}</Badge>
                  <h4 className="mt-4 font-display text-2xl font-black">{challenge.title}</h4>
                  <p className="mt-3 text-[color:var(--muted)]">{challenge.problemStatement}</p>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <Mini title="Brute force" text={challenge.bruteForce} />
                    <Mini title="Optimized" text={challenge.optimized} />
                    <Mini title="Time" text={challenge.timeComplexity} />
                    <Mini title="Space" text={challenge.spaceComplexity} />
                  </div>
                  <pre className="mt-5 overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm text-slate-100">{challenge.solutions.JavaScript}</pre>
                </Card>
              ))}
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <Card className="text-center">
              <p className="text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">Preparation Readiness</p>
              <div className="mx-auto my-7 flex h-40 w-40 items-center justify-center rounded-full border-[14px] border-[color:var(--primary)]/25">
                <span className="font-display text-5xl font-black text-[color:var(--primary)]">{session.readinessScore}</span>
              </div>
              <p className="text-sm text-[color:var(--muted)]">Strong foundation with clear focus areas before interview day.</p>
            </Card>

            <Card>
              <h4 className="mb-4 text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">Critical Focus Areas</h4>
              <div className="space-y-3">
                {session.weakAreas.map((area, index) => (
                  <div key={area} className="flex items-center justify-between">
                    <span className="flex items-center gap-2 font-bold"><span className="h-2 w-2 rounded-full bg-[color:var(--primary)]" />{area}</span>
                    <span className="text-xs font-black text-[color:var(--muted)]">{index === 0 ? "Low" : "Improve"}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h4 className="mb-4 font-display text-xl font-black">Roadmap</h4>
              <ol className="space-y-3 text-sm text-[color:var(--muted)]">
                {session.roadmap.map((item, index) => (
                  <li key={item} className="flex gap-3"><span className="font-black text-[color:var(--primary)]">{index + 1}</span>{item}</li>
                ))}
              </ol>
            </Card>

            <Card>
              <h4 className="mb-4 font-display text-xl font-black">Resources</h4>
              <div className="space-y-3">
                {session.resources.map((resource) => (
                  <a key={resource.url} href={resource.url} target="_blank" className="block rounded-xl border border-[color:var(--outline)]/20 p-4 transition hover:border-[color:var(--primary)]/40">
                    <span className="mb-2 inline-flex items-center gap-2 text-xs font-black uppercase text-[color:var(--primary)]">
                      {resource.type} <ExternalLink size={12} />
                    </span>
                    <p className="font-black">{resource.title}</p>
                    <p className="mt-1 text-xs text-[color:var(--muted)]">{resource.reason}</p>
                  </a>
                ))}
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}

function Mini({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-xl bg-[color:var(--surface-low)] p-4">
      <p className="text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">{title}</p>
      <p className="mt-2 text-sm">{text}</p>
    </div>
  );
}
