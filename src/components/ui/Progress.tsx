import { cn } from "@/lib/utils";

export function Progress({
  value,
  color,
  className,
  label,
}: {
  value: number; // 0–100
  color?: string;
  className?: string;
  label?: string;
}) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(v)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-surface-3", className)}
    >
      <div
        className="h-full rounded-full bg-mint transition-[width] duration-500"
        style={{ width: `${v}%`, ...(color ? { backgroundColor: color } : {}) }}
      />
    </div>
  );
}
