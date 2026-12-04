"use client"

import * as React from "react"
import { Percent, TrendingDown, TrendingUp } from "lucide-react"
import { Area, AreaChart } from "recharts"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

// static data
const label = "Conversion Rate"
const value = "68.4%"
const change = 0.6 // negative value = red + down arrow
const period = "vs last month"
const iconBg = "bg-linear-to-br from-rose-400 to-rose-600"

const chartConfig = {
  value: { label, color: "var(--chart-5)" },
} satisfies ChartConfig

const chartData = [
  { trend: 1, value: 9.8 },
  { trend: 2, value: 8.9 },
  { trend: 3, value: 8.1 },
  { trend: 4, value: 7.4 },
  { trend: 5, value: 6.5 },
  { trend: 6, value: 5.8 },
  { trend: 7, value: 4.6 },
  { trend: 8, value: 3.7 },
  { trend: 9, value: 2.8 },
  { trend: 10, value: 1.9 },
]

export default function ConversionRateChart() {
  const id = React.useId().replace(/:/g, "")
  const patternId = `pattern-${id}`
  const maskId = `mask-${id}`
  const gradientId = `fade-${id}`

  const up = change >= 0
  const DeltaIcon = up ? TrendingUp : TrendingDown

  return (
    <Card className="h-full">
      <CardContent className="p-6">
      {/* header */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-semibold tracking-tight tabular-nums">{value}</p>
          <div className="flex items-center gap-2 pt-1">
            <Badge
              variant="secondary"
              className={`gap-1 rounded-full border-0 px-2 tabular-nums ${
                up
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "bg-red-500/10 text-red-600 dark:text-red-400"
              }`}
            >
              <DeltaIcon className="size-3.5" />
              {up ? "+" : "−"}
              {Math.abs(change)}%
            </Badge>
            <span className="text-xs text-muted-foreground">{period}</span>
          </div>
        </div>

        {/* gradient icon box */}
        <div className="flex size-10 items-center justify-center rounded-lg border border-border p-0.5 shadow">
          <div className={`flex size-full items-center justify-center rounded-md text-white ${iconBg}`}>
            <Percent className="size-5" />
          </div>
        </div>
      </div>

      {/* area chart with diagonal stripe pattern, full-bleed */}
      <ChartContainer config={chartConfig} className="mt-4 aspect-auto h-16 w-full">
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{ left: 0, right: 0, top: 4, bottom: 0 }}
          >
                <defs>
                    {/* Diagonal stripe pattern */}
                    <pattern
                        id={patternId}
                        width="5"
                        height="5"
                        patternUnits="userSpaceOnUse"
                        patternTransform="rotate(-45)"
                    >
                        {/* light tint background */}
                        <rect width="5" height="5" fill="var(--color-value)" fillOpacity={0.12} />
                        {/* stripe line */}
                        <rect width="1" height="5" fill="var(--color-value)" fillOpacity={0.55} />
                    </pattern>

                    {/* Optional: fade the stripes toward the bottom */}
                    <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="white" stopOpacity={1} />
                        <stop offset="100%" stopColor="white" stopOpacity={0.15} />
                    </linearGradient>
                    <mask id={maskId}>
                        <rect width="100%" height="100%" fill={`url(#${gradientId})`} />
                    </mask>
                </defs>

                <ChartTooltip
                    cursor={true}
                    allowEscapeViewBox={{ x: true, y: true }}
                    wrapperStyle={{ zIndex: 50 }}
                    content={
                        <ChartTooltipContent
                            hideLabel
                            hideIndicator
                            className="min-w-0 gap-0 rounded-md px-2 py-1 text-xs shadow-md"
                            formatter={(value) => (
                                <span className="font-medium tabular-nums text-foreground">
                                    {value}
                                </span>
                            )}
                        />
                    }
                />

                <Area
                    dataKey="value"
                    type="step"
                    fill={`url(#${patternId})`}
                    stroke="var(--color-value)"
                    strokeWidth={1.5}
                    dot={false}
                    isAnimationActive={false}
                    mask={`url(#${maskId})`}   // remove this line for solid stripes, no fade
                />
            </AreaChart>
      </ChartContainer>
      </CardContent>
    </Card>
  )
}