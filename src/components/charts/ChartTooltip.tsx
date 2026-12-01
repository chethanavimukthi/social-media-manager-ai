"use client";

interface TooltipEntry {
  name?: string | number;
  value?: number | string | (number | string)[];
  color?: string;
  dataKey?: string | number | ((obj: unknown) => unknown);
  payload?: Record<string, unknown>;
}

export interface ChartTooltipProps {
  active?: boolean;
  payload?: readonly TooltipEntry[];
  label?: string | number;
  formatter?: (value: number) => string;
  /** Optional display names keyed by dataKey. */
  names?: Record<string, string>;
}

/** Dark tooltip shared by every chart: values in ink, color swatch carries identity. */
export function ChartTooltip({ active, payload, label, formatter, names }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  const fmt = formatter ?? ((v: number) => new Intl.NumberFormat("en-US").format(v));
  return (
    <div className="min-w-36 rounded-xl border border-line-strong bg-[#14171b]/95 px-3 py-2.5 shadow-2xl shadow-black/40 backdrop-blur">
      {label !== undefined && <p className="mb-1.5 text-xs font-medium text-ink-3">{label}</p>}
      <div className="space-y-1">
        {payload.map((p, i) => {
          const key = String(p.dataKey ?? p.name ?? i);
          return (
            <div key={key} className="flex items-center justify-between gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-ink-2">
                <span className="size-2 rounded-full" style={{ backgroundColor: p.color }} />
                {names?.[key] ?? p.name}
              </span>
              <span className="font-medium tabular-nums text-ink">{fmt(Number(p.value))}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
