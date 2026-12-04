"use client"

import * as React from "react"
import { Users, TrendingDown, TrendingUp } from "lucide-react"
import { Area, AreaChart } from "recharts"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const label = "Total Active Users"
const value = "3,250"
const change = 12.5
const period = "vs last month"
const iconBg = "bg-linear-to-br from-blue-400 to-blue-600"

const chartConfig = {
  users: { label: "Active Users", color: "var(--chart-1)" },
} satisfies ChartConfig

const chartData = [
  { trend: 1, users: 120 },
  { trend: 2, users: 185 },
  { trend: 3, users: 160 },
  { trend: 4, users: 245 },
  { trend: 5, users: 210 },
  { trend: 6, users: 290 },
  { trend: 7, users: 235 },
  { trend: 8, users: 320 },
  { trend: 9, users: 275 },
  { trend: 10, users: 365 },
]

export default function ActiveUsersChart() {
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
              <Users className="size-5" />
            </div>
          </div>
        </div>

        {/* Area Chart */}
        <ChartContainer
          config={chartConfig}
          className="mt-4 aspect-auto h-16 w-full"
        >
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{ left: 0, right: 0, top: 4, bottom: 0 }}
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
                  fill="var(--color-users)"
                  fillOpacity={0.12}
                />
                <rect
                  width="1"
                  height="5"
                  fill="var(--color-users)"
                  fillOpacity={0.55}
                />
              </pattern>

              <linearGradient
                id={gradientId}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="white" stopOpacity={1} />
                <stop offset="100%" stopColor="white" stopOpacity={0.15} />
              </linearGradient>

              <mask id={maskId}>
                <rect
                  width="100%"
                  height="100%"
                  fill={`url(#${gradientId})`}
                />
              </mask>
            </defs>

            <ChartTooltip
              cursor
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
              dataKey="users"
              type="step"
              fill={`url(#${patternId})`}
              stroke="var(--color-users)"
              strokeWidth={1.5}
              dot={false}
              isAnimationActive={false}
              mask={`url(#${maskId})`}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}