import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui";

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-4xl px-5 py-12 lg:px-10">
        <h2 className="font-display text-5xl font-black">Settings</h2>
        <div className="mt-8 space-y-6">
          <Card>
            <h3 className="font-display text-2xl font-black">Account</h3>
            <p className="mt-2 text-[color:var(--muted)]">Demo account mode. Real auth can be wired with Clerk or Better Auth later.</p>
          </Card>
          <Card>
            <h3 className="font-display text-2xl font-black">AI Usage</h3>
            <p className="mt-2 text-[color:var(--muted)]">Free generation limit is currently 4. Subscription gating is intentionally excluded from v1.</p>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
