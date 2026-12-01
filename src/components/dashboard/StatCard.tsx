import { Card } from "@/components/ui/Card";
import { Delta } from "@/components/ui/Delta";
import { Sparkline } from "@/components/charts/Sparkline";
import type { Kpi } from "@/lib/mock-data";

export function StatCard({ kpi }: { kpi: Kpi }) {
  return (
    <Card interactive className="p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[13px] font-medium text-ink-2">{kpi.label}</p>
        <Delta value={kpi.delta} />
      </div>
      <p className="mt-3 text-[28px] font-semibold leading-none tracking-tight tabular-nums text-ink">{kpi.value}</p>
      <p className="mt-2 text-xs text-ink-3">{kpi.hint}</p>
      <div className="mt-3 -mx-1">
        <Sparkline data={kpi.spark} />
      </div>
    </Card>
  );
}
