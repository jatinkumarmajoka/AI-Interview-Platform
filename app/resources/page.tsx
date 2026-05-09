import { Bookmark, BookOpen, Code2, GitBranch, Search } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui";

const resources = [
  ["System Design Primer", "GitHub", "The gold standard for system design interview preparation.", GitBranch],
  ["Tech Interview Handbook", "Guide", "DSA and behavioral preparation structure for software engineers.", BookOpen],
  ["React 18 Concurrent Patterns", "Frontend", "Rendering, transitions, and practical performance patterns.", Code2],
  ["Database Indexing Internals", "Backend", "B-Trees, LSM Trees, and query planning fundamentals.", BookOpen],
  ["Behavioral STAR Method", "Behavioral", "Craft strong narratives around conflict, leadership, and ambiguity.", BookOpen],
  ["Open Source Scalability", "GitHub", "Real-world distributed systems and microservice communication patterns.", GitBranch]
] as const;

export default function ResourcesPage() {
  return (
    <AppShell>
      <section className="bg-[color:var(--surface-low)]/55 px-5 py-16 text-center lg:px-10">
        <h2 className="font-display text-5xl font-black">The Knowledge Engine</h2>
        <p className="mx-auto mt-4 max-w-2xl text-[color:var(--muted)]">
          Curated interview preparation material from engineering teams, open source repositories, docs, and technical guides.
        </p>
        <div className="mx-auto mt-8 flex max-w-2xl items-center rounded-full bg-[color:var(--surface)] px-5 py-4 shadow-xl shadow-slate-900/5">
          <Search size={20} className="text-[color:var(--muted)]" />
          <input className="ml-3 w-full border-0 bg-transparent outline-none" placeholder="Search distributed systems, frontend, DSA..." />
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-10">
        <Card className="mb-10 overflow-hidden bg-slate-950 p-10 text-white">
          <p className="text-sm font-black uppercase tracking-widest text-blue-200">Featured Resource</p>
          <h3 className="mt-3 font-display text-4xl font-black">The Ultimate System Design Interview Guide</h3>
          <p className="mt-4 max-w-2xl text-slate-300">A practical path through load balancing, caching, queues, partitioning, CAP, consistency, and failure recovery.</p>
          <button className="mt-8 rounded-xl bg-white px-6 py-3 font-black text-slate-950">Start Learning</button>
        </Card>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {resources.map(([title, type, text, Icon]) => (
            <Card key={title} className="flex min-h-64 flex-col">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[color:var(--primary)]/10 text-[color:var(--primary)]"><Icon /></div>
                <span className="rounded-full bg-[color:var(--surface-high)] px-3 py-1 text-xs font-black text-[color:var(--muted)]">{type}</span>
              </div>
              <h3 className="font-display text-2xl font-black">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-[color:var(--muted)]">{text}</p>
              <button className="mt-6 inline-flex items-center gap-2 text-sm font-black text-[color:var(--primary)]"><Bookmark size={16} /> Save</button>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
