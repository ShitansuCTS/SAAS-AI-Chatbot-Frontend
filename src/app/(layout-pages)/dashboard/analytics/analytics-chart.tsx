"use client"

import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
} from "recharts"
import { format } from "date-fns"

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  METRICS,
  fmtValue,
  type ChartRow,
  type ChartType,
  type Granularity,
  type Metric,
} from "./analytics-data"

type Props = {
  data: ChartRow[]
  metric: Metric
  granularity: Granularity
  chartType: ChartType
  compare: boolean
}

export default function AnalyticsChart({
  data,
  metric,
  granularity,
  chartType,
  compare,
}: Props) {
  const chartConfig = {
    value: { label: METRICS[metric].label, color: METRICS[metric].color },
    prev: { label: "Previous period", color: "var(--muted-foreground)" },
  } satisfies ChartConfig

  const xFormat = (d: Date) =>
    granularity === "month" ? format(d, "MMM yy") : format(d, "MMM d")

  const sharedSeries = {
    dataKey: "value",
    stroke: "var(--color-value)",
    strokeWidth: 2,
  }

  return (
    <ChartContainer config={chartConfig} className="h-[340px] w-full">
      <ComposedChart accessibilityLayer data={data} margin={{ left: 4, right: 12 }}>
        <defs>
          {/* Diagonal stripe pattern */}
          <pattern
            id="patternValue"
            width="5"
            height="5"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-45)"
          >
            <rect width="5" height="5" fill="var(--color-value)" fillOpacity={0.12} />
            <rect width="1" height="5" fill="var(--color-value)" fillOpacity={0.55} />
          </pattern>

          {/* Fade the stripes toward the bottom */}
          <linearGradient id="fadeValue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity={1} />
            <stop offset="100%" stopColor="white" stopOpacity={0.15} />
          </linearGradient>
          <mask id="maskValue">
            <rect width="100%" height="100%" fill="url(#fadeValue)" />
          </mask>
        </defs>

        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={32}
          tickFormatter={(d: Date) => xFormat(d)}
        />
        <YAxis
          width={44}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v: number) => fmtValue(metric, v)}
        />
        <ChartTooltip
          cursor={{ strokeDasharray: "4 4" }}
          content={
            <ChartTooltipContent
              indicator="dot"
              labelFormatter={(_, p) =>
                p?.[0]?.payload?.label
                  ? format(p[0].payload.label, "EEE, MMM d, yyyy")
                  : ""
              }
              formatter={(value, name) => (
                <div className="flex w-full items-center justify-between gap-6">
                  <span className="text-muted-foreground">
                    {chartConfig[name as keyof typeof chartConfig]?.label}
                  </span>
                  <span className="font-mono font-medium tabular-nums">
                    {fmtValue(metric, Number(value))}
                  </span>
                </div>
              )}
            />
          }
        />

        {chartType === "area" && (
          <Area
            {...sharedSeries}
            type="linear"
            fill="url(#patternValue)"
            mask="url(#maskValue)"
          />
        )}
        {chartType === "bar" && (
          <Bar
            dataKey="value"
            fill="url(#patternValue)"
            stroke="var(--color-value)"
            strokeWidth={1.5}
            radius={[4, 4, 0, 0]}
            mask="url(#maskValue)"
          />
        )}
        {chartType === "line" && (
          <Line {...sharedSeries} type="linear" dot={false} activeDot={{ r: 4 }} />
        )}

        {compare && (
          <Line
            dataKey="prev"
            type="linear"
            stroke="var(--color-prev)"
            strokeWidth={1.5}
            strokeDasharray="5 4"
            dot={false}
          />
        )}

        <ChartLegend content={<ChartLegendContent />} />
      </ComposedChart>
    </ChartContainer>
  )
}
