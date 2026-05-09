"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Loader2, Sparkles, Upload } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui";
import { canGenerate, generateSession, getUsage, saveSession } from "@/lib/client-store";
import { quotaLimit, sampleInput } from "@/lib/demo-data";
import type { InterviewInput, InterviewType } from "@/lib/types";

export default function NewPrepPage() {
  const router = useRouter();
  const [input, setInput] = useState<InterviewInput>(sampleInput);
  const [usage, setUsage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => setUsage(getUsage()), []);

  const remaining = useMemo(() => Math.max(quotaLimit - usage, 0), [usage]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!canGenerate()) {
      setError("You have used your free AI interview generations. More usage will be available when subscriptions launch.");
      return;
    }

    setLoading(true);
    try {
      const session = await generateSession(input);
      saveSession(session);
      router.push(`/interview/${session.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-5 py-12 lg:px-10">
        <div className="mb-8">
          <p className="text-sm font-black uppercase tracking-widest text-[color:var(--primary)]">New Interview Prep</p>
          <h2 className="mt-2 font-display text-5xl font-black">Generate a targeted prep pack.</h2>
          <p className="mt-3 max-w-2xl text-[color:var(--muted)]">
            Fill the context once. Aether creates likely rounds, questions, coding practice, resources, weak areas, and readiness score.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
          <Card>
            <form onSubmit={onSubmit} className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Company name" value={input.company} onChange={(company) => setInput({ ...input, company })} />
                <Field label="Job title" value={input.jobTitle} onChange={(jobTitle) => setInput({ ...input, jobTitle })} />
                <Select
                  label="Job level"
                  value={input.level}
                  options={["Intern", "Fresher", "SDE 1", "SDE 2", "Senior"]}
                  onChange={(level) => setInput({ ...input, level })}
                />
                <Select
                  label="Interview type"
                  value={input.interviewType}
                  options={["Frontend", "Backend", "Full Stack", "Mobile", "DevOps"]}
                  onChange={(interviewType) => setInput({ ...input, interviewType: interviewType as InterviewType })}
                />
                <Field label="Target interview date" type="date" value={input.targetDate} onChange={(targetDate) => setInput({ ...input, targetDate })} />
                <Field label="Preferred tech stack" value={input.techStack} onChange={(techStack) => setInput({ ...input, techStack })} />
              </div>

              <TextArea label="Job description" value={input.jobDescription} onChange={(jobDescription) => setInput({ ...input, jobDescription })} />
              <TextArea label="Resume text" value={input.resumeText} onChange={(resumeText) => setInput({ ...input, resumeText })} />

              <div className="rounded-2xl border-2 border-dashed border-[color:var(--outline)]/40 bg-[color:var(--surface-low)]/50 p-6 text-center">
                <Upload className="mx-auto mb-3 text-[color:var(--primary)]" />
                <p className="font-black">Resume upload placeholder</p>
                <p className="mt-1 text-sm text-[color:var(--muted)]">
                  For this MVP, paste resume text. PDF parsing is the next production step.
                </p>
              </div>

              {error && (
                <div className="flex gap-3 rounded-xl border border-[color:var(--danger)]/30 bg-[color:var(--danger)]/10 p-4 text-[color:var(--danger)]">
                  <AlertTriangle size={20} />
                  <p className="text-sm font-bold">{error}</p>
                </div>
              )}

              <button
                disabled={loading || remaining <= 0}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[color:var(--primary)] px-6 py-4 font-black text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                {loading ? "Generating with Gemini..." : "Generate Interview Pack"}
              </button>
            </form>
          </Card>

          <aside className="space-y-6">
            <Card>
              <p className="text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">Free Usage</p>
              <p className="mt-4 font-display text-5xl font-black text-[color:var(--primary)]">{remaining}</p>
              <p className="mt-2 text-sm text-[color:var(--muted)]">generations left out of {quotaLimit}</p>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-[color:var(--surface-high)]">
                <div className="h-full rounded-full bg-[color:var(--primary)]" style={{ width: `${(usage / quotaLimit) * 100}%` }} />
              </div>
            </Card>
            <Card>
              <h3 className="font-display text-2xl font-black">Quality guardrails</h3>
              <ul className="mt-4 space-y-3 text-sm text-[color:var(--muted)]">
                <li>Structured JSON output validation.</li>
                <li>Gemini fallback demo when API key is missing.</li>
                <li>Usage limit enforced before generation.</li>
                <li>No fake subscription flow in v1.</li>
              </ul>
            </Card>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}

function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (value: string) => void; type?: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-[color:var(--outline)]/35 bg-[color:var(--surface)] px-4 py-3 outline-none focus:focus-ring"
      />
    </label>
  );
}

function Select({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-[color:var(--outline)]/35 bg-[color:var(--surface)] px-4 py-3 outline-none focus:focus-ring"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function TextArea({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">{label}</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={6}
        className="w-full resize-y rounded-xl border border-[color:var(--outline)]/35 bg-[color:var(--surface)] px-4 py-3 outline-none focus:focus-ring"
      />
    </label>
  );
}
