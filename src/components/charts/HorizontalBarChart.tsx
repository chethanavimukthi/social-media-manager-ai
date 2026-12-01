"use client";

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChartTooltip } from "./ChartTooltip";
import { AXIS_TICK } from "./TrendAreaChart";

interface Row {
  label: string;
  value: number;
  color?: string;
}

/** Horizontal bars for comparing magnitude across a handful of categories. */
export function HorizontalBarChart({
  data,
  name,
  unit = "",
  height,
  color = "#5AE9A4",
}: {
  data: Row[];
  name: string;
  /** Suffix appended to values in the tooltip, e.g. "%". Strings keep this usable from server components. */
  unit?: string;
  height?: number;
  color?: string;
}) {
  const h = height ?? data.length * 40 + 16;
  return (
    <div style={{ height: h }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 12, left: 0, bottom: 0 }} barCategoryGap="28%">
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="label"
            tick={{ ...AXIS_TICK, fill: "#a3a9b1", fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            width={112}
          />
          <Tooltip cursor={{ fill: "rgb(255 255 255 / 0.03)" }} content={<ChartTooltip formatter={(v) => `${v}${unit}`} />} />
          <Bar dataKey="value" name={name} radius={[0, 4, 4, 0]} isAnimationActive={false}>
            {data.map((d) => (
              <Cell key={d.label} fill={d.color ?? color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
