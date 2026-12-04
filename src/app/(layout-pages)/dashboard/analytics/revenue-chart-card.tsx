"use client"

import * as React from "react"
import { DollarSign, TrendingDown, TrendingUp } from "lucide-react"
import { Bar, BarChart } from "recharts"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

const label = "Total Revenue"
const value = "$1,250"
const change = 12.5
const period = "vs last month"
const iconBg = "bg-linear-to-br from-amber-400 to-amber-600"

const chartConfig = {
  revenue: { label: "Revenue", color: "var(--chart-3)" },
} satisfies ChartConfig

const chartData = [
  { trend: 1, revenue: 320 },
  { trend: 2, revenue: 780 },
  { trend: 3, revenue: 450 },
  { trend: 4, revenue: 920 },
  { trend: 5, revenue: 610 },
  { trend: 6, revenue: 380 },
  { trend: 7, revenue: 850 },
  { trend: 8, revenue: 540 },
  { trend: 9, revenue: 1080 },
  { trend: 10, revenue: 720 },
]

export default function RevenueChartCard() {
  const id = React.useId().replace(/:/g, "")
  const patternId = `pattern-${id}`
  const maskId = `mask-${id}`
  const gradientId = `fade-${id}`

  const up = change >= 0
  const DeltaIcon = up ? TrendingUp : TrendingDown

  return (
    <Card className="h-full overflow-hidden">
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-2xl font-semibold tracking-tight tabular-nums">
              {value}
            </p>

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

              <span className="text-xs text-muted-foreground">
                {period}
              </span>
            </div>
          </div>

          {/* Gradient Icon */}
          <div className="flex size-10 items-center justify-center rounded-lg border border-border p-0.5 shadow">
            <div
              className={`flex size-full items-center justify-center rounded-md text-white ${iconBg}`}
            >
              <DollarSign className="size-5" />
            </div>
          </div>
        </div>

        {/* Bar Chart with Diagonal Stripe Pattern */}
<ChartContainer
  config={chartConfig}
  className="mt-4 aspect-auto h-16 w-full"
>
  <BarChart
    accessibilityLayer
    data={chartData}
    margin={{ left: 0, right: 0, top: 4, bottom: 0 }}
    barCategoryGap="25%"
  >
    <defs>
      <pattern
        id={patternId}
        width="5"
        height="5"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(-45)"
      >
        <rect
          width="5"
          height="5"
          fill="var(--color-revenue)"
          fillOpacity={0.12}
        />
        <rect
          width="1"
          height="5"
          fill="var(--color-revenue)"
          fillOpacity={0.55}
        />
      </pattern>
    </defs>

    <ChartTooltip
      cursor={false}
      allowEscapeViewBox={{ x: true, y: true }}
      wrapperStyle={{ zIndex: 50 }}
      content={
        <ChartTooltipContent
          hideLabel
          hideIndicator
          className="min-w-0 gap-0 rounded-md px-2 py-1 text-xs shadow-md"
          formatter={(tooltipValue) => (
            <span className="font-medium tabular-nums text-foreground">
              {usd.format(Number(tooltipValue))}
            </span>
          )}
        />
      }
    />

    <Bar
      dataKey="revenue"
      fill={`url(#${patternId})`}
      stroke="var(--color-revenue)"
      strokeWidth={1}
      radius={[3, 3, 0, 0]}
      isAnimationActive={false}
    />
  </BarChart>
</ChartContainer>
      </CardContent>
    </Card>
  )
}