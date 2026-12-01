"use client";

import { useMemo, useState } from "react";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { TrendAreaChart } from "@/components/charts/TrendAreaChart";
import { seriesFor, type RangeKey } from "@/lib/mock-data";

type Metric = "views" | "engagementRate" | "followers";

const METRICS: { key: Metric; label: string }[] = [
  { key: "views", label: "Views" },
  { key: "engagementRate", label: "Engagement" },
  { key: "followers", label: "Followers" },
];

const RANGES: { key: RangeKey; label: string }[] = [
  { key: "7d", label: "7D" },
  { key: "30d", label: "30D" },
  { key: "90d", label: "90D" },
];

export function PerformanceCard() {
  const [metric, setMetric] = useState<Metric>("views");
  const [range, setRange] = useState<RangeKey>("30d");
  const data = useMemo(() => seriesFor(range), [range]);

  const isRate = metric === "engagementRate";

  return (
    <Card>
      <CardHeader
        title="Performance"
        description="All platforms combined"
        action={<SegmentedControl options={RANGES} value={range} onChange={setRange} ariaLabel="Date range" />}
      />
      <CardBody>
        <SegmentedControl options={METRICS} value={metric} onChange={setMetric} ariaLabel="Metric" className="mb-5" />
        <TrendAreaChart
          data={data}
          dataKey={metric}
          name={METRICS.find((m) => m.key === metric)!.label}
          valueFormatter={isRate ? (v) => `${v.toFixed(2)}%` : undefined}
          tickFormatter={isRate ? (v) => `${v}%` : undefined}
          domain={metric === "views" ? [0, "auto"] : ["auto", "auto"]}
        />
      </CardBody>
    </Card>
  );
}
