import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { AccountCards } from "@/components/accounts/AccountCards";

export const metadata: Metadata = { title: "Connected Accounts" };

export default function AccountsPage() {
  return (
    <div className="animate-fade-up space-y-6">
      <PageHeader
        eyebrow="Connected Accounts"
        title="Connect your platforms"
        description="Link your social accounts so the AI can analyze your real performance. Nothing is connected yet."
        demo={false}
      />

      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="text-3xl font-semibold tracking-tight tabular-nums text-ink">0 / 4</div>
          <div>
            <p className="text-sm font-medium text-ink">Platforms connected</p>
            <p className="text-xs text-ink-3">The rest of the app is showing demo data until you connect.</p>
          </div>
        </div>
        <div className="flex gap-2.5 text-xs leading-5 text-ink-3 sm:ml-auto sm:max-w-sm">
          <ShieldCheck className="size-4 shrink-0 text-mint" />
          Read-only access. We will never post, comment or message on your behalf without explicit approval.
        </div>
      </div>

      <AccountCards />
    </div>
  );
}
