import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { PlatformTag } from "@/components/ui/PlatformIcon";
import type { PlatformId } from "@/lib/platforms";

interface Props {
  title: string;
  body: string;
  impact: string;
  platform: PlatformId;
  index: number;
}

export function RecommendationCard({ title, body, impact, platform, index }: Props) {
  return (
    <div className="group relative rounded-xl border border-line bg-surface-2/50 p-4 transition-all duration-200 hover:border-mint/30 hover:bg-surface-2">
      <div className="flex items-start gap-3">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-mint-soft text-[11px] font-semibold text-mint">
          {index}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[13.5px] font-medium leading-5 text-ink">{title}</p>
          <p className="mt-1 text-xs leading-5 text-ink-2">{body}</p>
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <PlatformTag id={platform} />
              <Badge tone={impact === "High" ? "mint" : "neutral"}>{impact} impact</Badge>
            </div>
            <ArrowRight className="size-4 text-ink-3 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
          </div>
        </div>
      </div>
    </div>
  );
}
