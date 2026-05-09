import { Lightbulb, Play, Send, Terminal } from "lucide-react";
import { AppShell } from "@/components/app-shell";

const code = `function twoSum(nums, target) {
  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }

  return [];
}`;

export default function CodingPage() {
  return (
    <AppShell>
      <div className="grid h-[calc(100vh-4rem)] overflow-hidden lg:grid-cols-[0.9fr_1.1fr_0.75fr]">
        <section className="overflow-y-auto border-r border-[color:var(--outline)]/20 bg-[color:var(--surface)] p-8">
          <div className="mb-5 flex gap-2">
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-black text-green-700">Easy</span>
            <span className="rounded-full bg-[color:var(--primary)]/10 px-3 py-1 text-xs font-black text-[color:var(--primary)]">Google</span>
          </div>
          <h2 className="font-display text-4xl font-black">1. Two Sum</h2>
          <p className="mt-5 leading-7 text-[color:var(--muted)]">
            Given an array of integers nums and an integer target, return indices of two numbers such that they add up to target.
          </p>
          <div className="mt-6 rounded-xl bg-[color:var(--surface-low)] p-4 font-mono text-sm">
            Input: nums = [2,7,11,15], target = 9<br />
            Output: [0,1]
          </div>
          <h3 className="mt-8 font-black">Constraints</h3>
          <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-[color:var(--muted)]">
            <li>{"2 <= nums.length <= 10^4"}</li>
            <li>{"-10^9 <= nums[i] <= 10^9"}</li>
            <li>Exactly one valid answer exists</li>
          </ul>
        </section>

        <section className="flex flex-col bg-[#0f172a] text-slate-100">
          <div className="flex h-14 items-center justify-between border-b border-white/10 px-6">
            <select className="rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-sm">
              <option>JavaScript</option>
              <option>Python</option>
            </select>
            <button className="inline-flex items-center gap-2 rounded-lg bg-blue-400/10 px-3 py-2 text-sm font-bold text-blue-200">
              <Lightbulb size={16} /> Think with AI
            </button>
          </div>
          <pre className="flex-1 overflow-auto p-6 font-mono text-sm leading-7">{code}</pre>
          <div className="flex justify-end gap-3 border-t border-white/10 bg-slate-950 p-5">
            <button className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-5 py-3 font-bold"><Play size={17} /> Run</button>
            <button className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-6 py-3 font-bold text-white"><Send size={17} /> Submit</button>
          </div>
        </section>

        <aside className="overflow-y-auto bg-[color:var(--surface-low)] p-6">
          <h3 className="mb-4 text-xs font-black uppercase tracking-widest text-[color:var(--muted)]">Test Cases</h3>
          {["Case 1", "Case 2", "Case 3"].map((test, index) => (
            <div key={test} className="mb-3 flex items-center justify-between rounded-xl bg-[color:var(--surface)] p-4">
              <span className="font-bold">{test}</span>
              <span className={index < 2 ? "text-green-600" : "text-[color:var(--muted)]"}>{index < 2 ? "Passed" : "Pending"}</span>
            </div>
          ))}
          <div className="mt-6 rounded-2xl bg-[color:var(--surface)] p-6">
            <div className="mb-4 flex items-center gap-2 text-[color:var(--primary)]"><Terminal size={18} /><h3 className="font-black">Efficiency Analysis</h3></div>
            <p className="text-sm text-[color:var(--muted)]">Time Complexity: <b className="text-[color:var(--primary)]">O(n)</b></p>
            <p className="mt-2 text-sm text-[color:var(--muted)]">Space Complexity: <b className="text-[color:var(--secondary)]">O(n)</b></p>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
