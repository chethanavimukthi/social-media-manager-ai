import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn, formatDelta } from "@/lib/utils";

/** Change indicator: arrow icon + signed value, so it never relies on color alone. */
export function Delta({ value, className }: { value: number; className?: string }) {
  const up = value >= 0;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 text-xs font-medium tabular-nums",
        up ? "text-positive" : "text-negative",
        className,
      )}
    >
      <Icon className="size-3.5" aria-hidden />
      {formatDelta(value)}
    </span>
  );
}
