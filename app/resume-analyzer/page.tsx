import { Upload, TrendingUp, Star, ExternalLink } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui";

export default function ResumeAnalyzerPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-10">
        <section className="mb-10 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-display text-5xl font-black">Resume Intelligence Analyzer</h2>
            <p className="mt-3 max-w-2xl text-[color:var(--muted)]">Optimize your profile for target roles using AI-assisted recruiter analysis.</p>
            <div className="mt-8 rounded-2xl border-2 border-dashed border-[color:var(--outline)]/45 bg-[color:var(--surface)] p-12 text-center">
              <Upload className="mx-auto mb-4 text-[color:var(--primary)]" size={42} />
              <h3 className="font-display text-2xl font-black">Drop your resume here</h3>
              <p className="mt-2 text-[color:var(--muted)]">MVP placeholder. Paste resume text in New Prep for generation.</p>
            </div>
          </div>
          <Card>
            <h3 className="mb-4 text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">Target Roles</h3>
            {["Senior Software Engineer", "Full Stack Developer", "Backend Engineer"].map((role, index) => (
              <div key={role} className={`mb-3 rounded-xl border p-4 font-bold ${index === 0 ? "border-[color:var(--primary)] bg-[color:var(--primary)]/10 text-[color:var(--primary)]" : "border-[color:var(--outline)]/25"}`}>
                {role}
              </div>
            ))}
          </Card>
        </section>

        <div className="grid gap-6 md:grid-cols-12">
          <Card className="md:col-span-4 text-center">
            <p className="text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">Overall Readiness</p>
            <p className="my-8 font-display text-7xl font-black text-[color:var(--primary)]">78</p>
            <p className="text-sm text-[color:var(--muted)]">Strongly aligned for the software engineer track.</p>
          </Card>
          <Card className="md:col-span-8">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">ATS Compatibility</h3>
              <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-xs font-black text-green-700"><TrendingUp size={14} /> Readable</span>
            </div>
            <Bar label="Keyword Density" value={92} />
            <Bar label="Formatting Compliance" value={65} />
            <Bar label="Experience Relevancy" value={84} />
          </Card>
          <Card className="md:col-span-6">
            <h3 className="mb-5 text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">Core Strengths</h3>
            {["Distributed Systems", "React/Next.js", "PostgreSQL", "API Design"].map((item) => (
              <p key={item} className="mb-3 flex items-center justify-between rounded-xl bg-[color:var(--surface-low)] p-3">
                {item}<Star size={16} className="text-[color:var(--primary)]" />
              </p>
            ))}
          </Card>
          <Card className="md:col-span-6">
            <h3 className="mb-5 text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">Suggested Portfolio Enhancements</h3>
            {["Kubernetes deployment demo", "GraphQL API design", "CI/CD pipeline with tests"].map((item) => (
              <p key={item} className="mb-3 flex items-center justify-between rounded-xl border border-[color:var(--outline)]/25 p-3">
                {item}<ExternalLink size={16} className="text-[color:var(--primary)]" />
              </p>
            ))}
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function Bar({ label, value }: { label: string; value: number }) {
  return (
    <div className="mb-5">
      <div className="mb-2 flex justify-between text-sm font-bold"><span>{label}</span><span>{value}%</span></div>
      <div className="h-2 overflow-hidden rounded-full bg-[color:var(--surface-high)]">
        <div className="h-full rounded-full bg-[color:var(--primary)]" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
