import type { ReactNode } from "react";
import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "mint" | "warning" | "negative" | "outline";

const TONES: Record<Tone, string> = {
  neutral: "bg-surface-3 text-ink-2",
  mint: "bg-mint-soft text-mint",
  warning: "bg-warning/12 text-warning",
  negative: "bg-negative/12 text-negative",
  outline: "border border-line-strong text-ink-2",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium leading-4 whitespace-nowrap",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Clear marker that the content beside it is sample data. */
export function DemoBadge({ className, label = "Demo data" }: { className?: string; label?: string }) {
  return (
    <span
      title="Sample data for preview only. No accounts are connected."
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-dashed border-warning/40 bg-warning/8 px-2 py-0.5 text-[11px] font-medium leading-4 text-warning whitespace-nowrap",
        className,
      )}
    >
      <FlaskConical className="size-3" aria-hidden />
      {label}
    </span>
  );
}
