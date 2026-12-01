"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PLATFORMS, PLATFORM_ORDER } from "@/lib/platforms";
import type { DailyPoint } from "@/lib/mock-data";
import { ChartTooltip } from "./ChartTooltip";
import { AXIS_TICK } from "./TrendAreaChart";

/** Daily views per platform — one line per platform, fixed identity colors. */
export function PlatformLinesChart({ data, height = 300 }: { data: DailyPoint[]; height?: number }) {
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 4, left: -8, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="#1f2328" />
          <XAxis dataKey="date" tick={AXIS_TICK} tickLine={false} axisLine={false} minTickGap={28} tickMargin={10} />
          <YAxis
            tick={AXIS_TICK}
            tickLine={false}
            axisLine={false}
            width={52}
            tickFormatter={(v: number) =>
              new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(v)
            }
          />
          <Tooltip
            cursor={{ stroke: "#3a4048", strokeWidth: 1, strokeDasharray: "3 3" }}
            content={<ChartTooltip />}
          />
          {PLATFORM_ORDER.map((id) => (
            <Line
              key={id}
              type="monotone"
              dataKey={id}
              name={PLATFORMS[id].name}
              stroke={PLATFORMS[id].color}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 2, stroke: "#111316" }}
              isAnimationActive={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
