import { Mic, PhoneOff, Video, Volume2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui";

export default function MockInterviewPage() {
  return (
    <AppShell>
      <div className="grid min-h-[calc(100vh-4rem)] gap-6 p-5 lg:grid-cols-[1.4fr_0.8fr] lg:p-8">
        <section className="flex flex-col gap-5">
          <Card className="flex flex-1 items-center justify-center overflow-hidden bg-slate-950 text-white">
            <div className="text-center">
              <div className="relative mx-auto mb-8 flex h-56 w-56 items-center justify-center rounded-full border border-blue-300/30">
                <div className="absolute inset-0 animate-ping rounded-full border border-blue-300/20" />
                <div className="flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-blue-300 to-violet-300 text-slate-950">
                  <Mic size={54} />
                </div>
              </div>
              <h2 className="font-display text-3xl font-black">Aether AI: Sarah</h2>
              <p className="mt-2 text-blue-100/80">Interviewer Mode: Analytical and Professional</p>
            </div>
          </Card>
          <Card className="flex items-center justify-center gap-5">
            {[Mic, Video, Volume2].map((Icon, index) => (
              <button key={index} className="flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--outline)]/40 text-[color:var(--muted)] hover:text-[color:var(--primary)]">
                <Icon size={20} />
              </button>
            ))}
            <button className="inline-flex items-center gap-2 rounded-full bg-[color:var(--danger)] px-7 py-3 font-black text-white">
              <PhoneOff size={18} /> End Interview
            </button>
          </Card>
        </section>

        <aside className="flex flex-col gap-5">
          <Card className="flex-1">
            <h3 className="font-display text-2xl font-black">Real-time Transcript</h3>
            <div className="mt-6 space-y-6">
              <Message who="Sarah (AI)" text="Tell me about a time when product priorities and engineering constraints conflicted. How did you handle the tradeoff?" />
              <Message who="You" text="I organized a cross-functional sync where we mapped must-haves and nice-to-haves, then proposed a phased rollout that protected reliability." user />
              <Message who="Sarah (AI)" text="Good. Now quantify the engineering impact and explain what you personally owned." />
            </div>
          </Card>
          <Card>
            <h3 className="mb-5 text-sm font-black uppercase tracking-widest text-[color:var(--muted)]">Live Performance Metric</h3>
            <Score label="Confidence" value={88} />
            <Score label="Technical Depth" value={74} />
            <Score label="Communication Flow" value={92} />
          </Card>
        </aside>
      </div>
    </AppShell>
  );
}

function Message({ who, text, user }: { who: string; text: string; user?: boolean }) {
  return (
    <div className={user ? "rounded-2xl bg-[color:var(--surface-low)] p-4" : ""}>
      <p className={`text-xs font-black uppercase ${user ? "text-[color:var(--secondary)]" : "text-[color:var(--primary)]"}`}>{who}</p>
      <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">{text}</p>
    </div>
  );
}

function Score({ label, value }: { label: string; value: number }) {
  return (
    <div className="mb-4 last:mb-0">
      <div className="mb-2 flex justify-between text-sm font-bold">
        <span>{label}</span>
        <span className="text-[color:var(--primary)]">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[color:var(--surface-high)]">
        <div className="h-full rounded-full bg-[color:var(--primary)]" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
