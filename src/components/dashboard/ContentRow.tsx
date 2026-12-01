import { Eye, Heart } from "lucide-react";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { Badge } from "@/components/ui/Badge";
import { PLATFORMS } from "@/lib/platforms";
import type { ContentItem } from "@/lib/mock-data";
import { cn, formatCompact } from "@/lib/utils";

export function PerformanceBadge({ vsMedian }: { vsMedian: number }) {
  if (vsMedian >= 1.5) return <Badge tone="mint">{vsMedian.toFixed(1)}× median</Badge>;
  if (vsMedian < 0.5) return <Badge tone="negative">{vsMedian.toFixed(2)}× median</Badge>;
  return <Badge>{vsMedian.toFixed(1)}× median</Badge>;
}

export function ContentRow({ item, showNote, className }: { item: ContentItem; showNote?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        "flex items-start gap-3.5 rounded-xl px-3 py-3 transition-colors duration-150 hover:bg-surface-2",
        className,
      )}
    >
      <PlatformIcon id={item.platform} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <p className="truncate text-sm font-medium text-ink">{item.title}</p>
        </div>
        <p className="mt-0.5 text-xs text-ink-3">
          {PLATFORMS[item.platform].name} · {item.format} · {item.publishedAt}
        </p>
        {showNote && item.note && <p className="mt-2 text-xs leading-5 text-ink-2">{item.note}</p>}
      </div>
      <div className="hidden shrink-0 items-center gap-5 sm:flex">
        <span className="flex items-center gap-1.5 text-xs tabular-nums text-ink-2">
          <Eye className="size-3.5 text-ink-3" aria-label="Views" />
          {formatCompact(item.views)}
        </span>
        <span className="flex items-center gap-1.5 text-xs tabular-nums text-ink-2">
          <Heart className="size-3.5 text-ink-3" aria-label="Engagement rate" />
          {item.engagementRate}%
        </span>
        <PerformanceBadge vsMedian={item.vsMedian} />
      </div>
    </div>
  );
}
