"use client"

import * as React from "react"
import { Eye, TrendingDown, TrendingUp } from "lucide-react"
import { Bar, BarChart } from "recharts"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const label = "Total Visitors"
const value = "25,300"
const change = -8.4
const period = "vs last month"
const iconBg = "bg-linear-to-br from-purple-400 to-purple-600"

const chartConfig = {
  visitors: { label: "Visitors", color: "var(--chart-4)" },
} satisfies ChartConfig

const chartData = [
  { trend: 1, visitors: 6200 },
  { trend: 2, visitors: 5700 },
  { trend: 3, visitors: 5300 },
  { trend: 4, visitors: 4800 },
  { trend: 5, visitors: 4200 },
  { trend: 6, visitors: 3900 },
  { trend: 7, visitors: 3400 },
  { trend: 8, visitors: 2900 },
  { trend: 9, visitors: 2400 },
  { trend: 10, visitors: 1800 },
]

export default function VisitorsChartCard() {
  const id = React.useId().replace(/:/g, "")
  const patternId = `pattern-${id}`

  const up = change >= 0
  const DeltaIcon = up ? TrendingUp : TrendingDown

  return (
    <Card className="h-full overflow-hidden w-full">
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
              <Eye className="size-5" />
            </div>
          </div>
        </div>

        {/* Striped Bar Chart */}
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
                  fill="var(--color-visitors)"
                  fillOpacity={0.12}
                />
                <rect
                  width="1"
                  height="5"
                  fill="var(--color-visitors)"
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
                      {Number(tooltipValue).toLocaleString("en-US")}
                    </span>
                  )}
                />
              }
            />

            <Bar
              dataKey="visitors"
              fill={`url(#${patternId})`}
              stroke="var(--color-visitors)"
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