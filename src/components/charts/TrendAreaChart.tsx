"use client";

import { useId } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChartTooltip } from "./ChartTooltip";

export const AXIS_TICK = { fill: "#6b727b", fontSize: 11 };

interface TrendAreaChartProps {
  data: object[];
  dataKey: string;
  name: string;
  color?: string;
  height?: number;
  valueFormatter?: (v: number) => string;
  tickFormatter?: (v: number) => string;
  domain?: [number | "auto" | "dataMin", number | "auto" | "dataMax"];
}

/** Single-series area chart with crosshair + tooltip. */
export function TrendAreaChart({
  data,
  dataKey,
  name,
  color = "#5AE9A4",
  height = 280,
  valueFormatter,
  tickFormatter,
  domain,
}: TrendAreaChartProps) {
  const gradientId = useId().replace(/:/g, "");
  const tickFmt =
    tickFormatter ??
    ((v: number) => new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(v));
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 4, left: -8, bottom: 0 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.28} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="#1f2328" />
          <XAxis
            dataKey="date"
            tick={AXIS_TICK}
            tickLine={false}
            axisLine={false}
            minTickGap={28}
            tickMargin={10}
          />
          <YAxis
            tick={AXIS_TICK}
            tickLine={false}
            axisLine={false}
            width={52}
            tickFormatter={tickFmt}
            domain={domain}
          />
          <Tooltip
            cursor={{ stroke: "#3a4048", strokeWidth: 1, strokeDasharray: "3 3" }}
            content={<ChartTooltip formatter={valueFormatter} />}
          />
          <Area
            type="monotone"
            dataKey={dataKey}
            name={name}
            stroke={color}
            strokeWidth={2}
            fill={`url(#${gradientId})`}
            activeDot={{ r: 4.5, strokeWidth: 2, stroke: "#111316", fill: color }}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
