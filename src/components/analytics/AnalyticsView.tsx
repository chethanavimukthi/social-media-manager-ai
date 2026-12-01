"use client";

import { useMemo, useState } from "react";
import { CalendarRange, Download } from "lucide-react";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { Button } from "@/components/ui/Button";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { Delta } from "@/components/ui/Delta";
import { TrendAreaChart } from "@/components/charts/TrendAreaChart";
import { PlatformLinesChart } from "@/components/charts/PlatformLinesChart";
import { FollowerGrowthChart } from "@/components/charts/FollowerGrowthChart";
import { HorizontalBarChart } from "@/components/charts/HorizontalBarChart";
import { PlatformLegend } from "@/components/charts/ChartLegend";
import { PLATFORMS, PLATFORM_ORDER } from "@/lib/platforms";
import {
  PLATFORM_SUMMARIES,
  RANGE_OPTIONS,
  previousSeriesFor,
  seriesFor,
  type DailyPoint,
  type RangeKey,
} from "@/lib/mock-data";
import { formatCompact, formatNumber } from "@/lib/utils";

function SummaryTile({ label, value, delta }: { label: string; value: string; delta?: number }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-4 transition-colors hover:border-line-strong">
      <p className="text-xs text-ink-3">{label}</p>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <p className="text-xl font-semibold tracking-tight tabular-nums text-ink">{value}</p>
        {delta !== undefined && <Delta value={delta} />}
      </div>
    </div>
  );
}

export function AnalyticsView() {
  const [range, setRange] = useState<RangeKey>("30d");
  const data = useMemo(() => seriesFor(range), [range]);

  const totals = useMemo(() => {
    const agg = (s: DailyPoint[]) => ({
      views: s.reduce((a, d) => a + d.views, 0),
      er: s.reduce((a, d) => a + d.engagementRate, 0) / s.length,
      gained: s[s.length - 1].followers - s[0].followers,
    });
    const cur = agg(data);
    const prevSeries = previousSeriesFor(range);
    const prev = prevSeries ? agg(prevSeries) : null;
    const change = (a: number, b?: number) => (b ? ((a - b) / b) * 100 : undefined);
    const peak = data.reduce((m, d) => (d.views > m.views ? d : m), data[0]);
    return {
      ...cur,
      peak,
      viewsDelta: change(cur.views, prev?.views),
      erDelta: change(cur.er, prev?.er),
      gainedDelta: change(cur.gained, prev?.gained),
    };
  }, [data, range]);

  const rangeLabel = RANGE_OPTIONS.find((r) => r.key === range)!;
  const engagementByPlatform = PLATFORM_ORDER.map((id) => ({
    label: PLATFORMS[id].name,
    value: PLATFORM_SUMMARIES.find((s) => s.id === id)!.engagementRate,
    color: PLATFORMS[id].color,
  }));

  return (
    <div className="space-y-6">
      {/* Date range toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl
            options={RANGE_OPTIONS.map((r) => ({ key: r.key, label: r.label }))}
            value={range}
            onChange={setRange}
            ariaLabel="Date range"
          />
          <button
            type="button"
            className="inline-flex h-9 items-center gap-2 rounded-xl border border-line px-3 text-[13px] text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
          >
            <CalendarRange className="size-4 text-ink-3" />
            {data[0].date} – {data[data.length - 1].date}
          </button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-ink-3">
            {previousSeriesFor(range) ? `Compared to previous ${rangeLabel.label}` : "No earlier demo period to compare"}
          </span>
          <Button size="sm" variant="ghost" disabled title="Available once accounts are connected">
            <Download className="size-3.5" /> Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <SummaryTile label="Total views" value={formatCompact(totals.views)} delta={totals.viewsDelta} />
        <SummaryTile label="Avg. engagement" value={`${totals.er.toFixed(2)}%`} delta={totals.erDelta} />
        <SummaryTile label="Followers gained" value={`+${formatNumber(totals.gained)}`} delta={totals.gainedDelta} />
        <SummaryTile label="Peak day" value={totals.peak.date} />
      </div>

      {/* Views & engagement trends — separate charts, never a dual axis */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader title="Views trend" description={`Daily views · last ${rangeLabel.label}`} />
          <CardBody>
            <TrendAreaChart data={data} dataKey="views" name="Views" domain={[0, "auto"]} height={260} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Engagement trend" description="Daily engagement rate, all platforms" />
          <CardBody>
            <TrendAreaChart
              data={data}
              dataKey="engagementRate"
              name="Engagement rate"
              height={260}
              valueFormatter={(v) => `${v.toFixed(2)}%`}
              tickFormatter={(v) => `${v}%`}
              domain={["auto", "auto"]}
            />
          </CardBody>
        </Card>
      </div>

      {/* Follower growth */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <Card className="xl:col-span-3">
          <CardHeader title="Follower growth" description="Total audience across all platforms" />
          <CardBody>
            <TrendAreaChart data={data} dataKey="followers" name="Total followers" height={260} domain={["auto", "auto"]} />
          </CardBody>
        </Card>
        <Card className="xl:col-span-2">
          <CardHeader title="New followers by platform" description="Monthly, last 5 months" />
          <CardBody>
            <PlatformLegend ids={PLATFORM_ORDER} />
            <div className="mt-4">
              <FollowerGrowthChart height={232} />
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Platform comparison */}
      <Card>
        <CardHeader
          title="Platform comparison"
          description={`Daily views by platform · last ${rangeLabel.label}`}
          action={<PlatformLegend ids={PLATFORM_ORDER} />}
          className="flex-col sm:flex-row"
        />
        <CardBody>
          <PlatformLinesChart data={data} />
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <Card className="xl:col-span-3 overflow-hidden">
          <CardHeader title="Platform breakdown" description="Last 30 days" />
          <CardBody className="px-0 sm:px-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-y border-line text-xs text-ink-3">
                    <th className="px-6 py-2.5 font-medium">Platform</th>
                    <th className="px-4 py-2.5 text-right font-medium">Audience</th>
                    <th className="px-4 py-2.5 text-right font-medium">Growth</th>
                    <th className="px-4 py-2.5 text-right font-medium">Views</th>
                    <th className="px-4 py-2.5 text-right font-medium">Eng. rate</th>
                    <th className="px-6 py-2.5 text-right font-medium">Posts</th>
                  </tr>
                </thead>
                <tbody>
                  {PLATFORM_SUMMARIES.map((s) => (
                    <tr key={s.id} className="border-b border-line last:border-0 transition-colors hover:bg-surface-2">
                      <td className="px-6 py-3">
                        <span className="flex items-center gap-3">
                          <PlatformIcon id={s.id} size="sm" />
                          <span className="font-medium text-ink">{PLATFORMS[s.id].name}</span>
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums text-ink">{formatCompact(s.audience)}</td>
                      <td className="px-4 py-3 text-right">
                        <Delta value={s.audienceDelta} />
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums text-ink-2">{formatCompact(s.views30d)}</td>
                      <td className="px-4 py-3 text-right tabular-nums text-ink-2">{s.engagementRate}%</td>
                      <td className="px-6 py-3 text-right tabular-nums text-ink-2">{s.posts30d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
        <Card className="xl:col-span-2">
          <CardHeader title="Engagement rate by platform" description="Last 30 days" />
          <CardBody>
            <HorizontalBarChart
              data={engagementByPlatform}
              name="Engagement rate"
              unit="%"
            />
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
