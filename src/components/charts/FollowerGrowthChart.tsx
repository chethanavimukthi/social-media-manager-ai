"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PLATFORMS, PLATFORM_ORDER } from "@/lib/platforms";
import { FOLLOWER_GROWTH_MONTHLY } from "@/lib/mock-data";
import { ChartTooltip } from "./ChartTooltip";
import { AXIS_TICK } from "./TrendAreaChart";

/** Stacked monthly followers gained per platform. 2px surface gap between segments. */
export function FollowerGrowthChart({ height = 280 }: { height?: number }) {
  const last = PLATFORM_ORDER[PLATFORM_ORDER.length - 1];
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={FOLLOWER_GROWTH_MONTHLY} margin={{ top: 8, right: 4, left: -8, bottom: 0 }} barCategoryGap="32%">
          <CartesianGrid vertical={false} stroke="#1f2328" />
          <XAxis dataKey="month" tick={AXIS_TICK} tickLine={false} axisLine={false} tickMargin={10} />
          <YAxis
            tick={AXIS_TICK}
            tickLine={false}
            axisLine={false}
            width={52}
            tickFormatter={(v: number) =>
              new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(v)
            }
          />
          <Tooltip cursor={{ fill: "rgb(255 255 255 / 0.03)" }} content={<ChartTooltip />} />
          {PLATFORM_ORDER.map((id) => (
            <Bar
              key={id}
              dataKey={id}
              name={PLATFORMS[id].name}
              stackId="growth"
              fill={PLATFORMS[id].color}
              stroke="#111316"
              strokeWidth={2}
              radius={id === last ? [4, 4, 0, 0] : 0}
              isAnimationActive={false}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
