import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { Delta } from "@/components/ui/Delta";
import { PLATFORMS } from "@/lib/platforms";
import type { PlatformSummary } from "@/lib/mock-data";
import { formatCompact } from "@/lib/utils";

/** Platform snapshot. Always shows the real connection status (not connected) next to demo numbers. */
export function PlatformCard({ summary }: { summary: PlatformSummary }) {
  const p = PLATFORMS[summary.id];
  return (
    <Card interactive className="group p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <PlatformIcon id={p.id} />
          <div>
            <p className="text-sm font-semibold text-ink">{p.name}</p>
            <p className="flex items-center gap-1.5 text-[11px] text-ink-3">
              <span className="size-1.5 rounded-full bg-ink-3" aria-hidden />
              Not connected
            </p>
          </div>
        </div>
        <Link
          href="/accounts"
          className="flex size-7 items-center justify-center rounded-lg text-ink-3 transition-colors hover:bg-surface-3 hover:text-ink"
          aria-label={`Connect ${p.name}`}
        >
          <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="mt-5 flex items-end justify-between gap-2">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-ink-3">{p.audienceLabel}</p>
          <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums text-ink">
            {formatCompact(summary.audience)}
          </p>
        </div>
        <Delta value={summary.audienceDelta} className="mb-1" />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4">
        <div>
          <p className="text-[11px] text-ink-3">Views · 30d</p>
          <p className="mt-0.5 text-sm font-medium tabular-nums text-ink">{formatCompact(summary.views30d)}</p>
        </div>
        <div>
          <p className="text-[11px] text-ink-3">Engagement</p>
          <p className="mt-0.5 text-sm font-medium tabular-nums text-ink">{summary.engagementRate}%</p>
        </div>
      </div>
    </Card>
  );
}
