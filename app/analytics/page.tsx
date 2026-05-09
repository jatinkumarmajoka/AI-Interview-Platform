import { Download, Share2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui";

export default function AnalyticsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-10">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-5xl font-black">Preparation Analytics</h2>
            <p className="mt-2 text-[color:var(--muted)]">Deep dive into readiness, solving velocity, focus areas, and recent activity.</p>
          </div>
          <div className="flex gap-3">
            <button className="inline-flex items-center gap-2 rounded-xl border border-[color:var(--outline)]/35 px-5 py-3 font-bold"><Download size={17} /> Export</button>
            <button className="inline-flex items-center gap-2 rounded-xl bg-[color:var(--primary)] px-5 py-3 font-bold text-white"><Share2 size={17} /> Share</button>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-8">
            <h3 className="font-display text-2xl font-black">Readiness Over Time</h3>
            <div className="mt-8 flex h-72 items-end gap-3 rounded-xl bg-[color:var(--surface-low)] p-5">
              {[38, 44, 52, 60, 66, 74, 82, 88].map((height, index) => (
                <div key={index} className="flex-1 rounded-t-xl bg-[color:var(--primary)]" style={{ height: `${height}%`, opacity: 0.35 + index * 0.08 }} />
              ))}
            </div>
          </Card>
          <Card className="lg:col-span-4">
            <h3 className="font-display text-2xl font-black">Skill Breakdown</h3>
            <div className="mt-6 space-y-5">
              <Bar label="System Design" value={81} />
              <Bar label="DSA" value={76} />
              <Bar label="Communication" value={92} />
              <Bar label="Resume Defense" value={85} />
            </div>
          </Card>
          <Card className="lg:col-span-6">
            <p className="text-sm font-black uppercase tracking-widest text-[color:var(--primary)]">Benchmark Insight</p>
            <p className="mt-3 font-display text-3xl font-black">You are in the top 5% of demo candidates for Backend SDE 1 readiness.</p>
          </Card>
          <Card className="lg:col-span-6">
            <p className="text-sm font-black uppercase tracking-widest text-[color:var(--tertiary)]">Priority Focus</p>
            <p className="mt-3 font-display text-3xl font-black">Focus on concurrency, indexing, and distributed caching before the next mock.</p>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function Bar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm font-bold"><span>{label}</span><span>{value}%</span></div>
      <div className="h-2 overflow-hidden rounded-full bg-[color:var(--surface-high)]">
        <div className="h-full rounded-full bg-[color:var(--secondary)]" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
