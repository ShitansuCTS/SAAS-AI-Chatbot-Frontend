"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"

type Period = "today" | "weekly" | "monthly"

type ChartPoint = { label: string; sales: number; profit: number }

type PeriodData = {
  description: string
  chart: ChartPoint[]
  conversion: string
  growth: { sales: number; profit: number; conversion: number }
  compare: string
}

// All values in $K
const periodData: Record<Period, PeriodData> = {
  today: {
    description: "Hourly performance today",
    chart: [
      { label: "8 AM", sales: 0.8, profit: 0.4 },
      { label: "10 AM", sales: 1.4, profit: 0.7 },
      { label: "12 PM", sales: 2.1, profit: 1.1 },
      { label: "2 PM", sales: 1.7, profit: 0.8 },
      { label: "4 PM", sales: 2.6, profit: 1.3 },
      { label: "6 PM", sales: 3.1, profit: 1.6 },
      { label: "8 PM", sales: 2.4, profit: 1.2 },
      { label: "10 PM", sales: 1.5, profit: 0.7 },
    ],
    conversion: "6.2%",
    growth: { sales: 8.2, profit: 5.1, conversion: -0.6 },
    compare: "vs. yesterday",
  },
  weekly: {
    description: "Business performance this week",
    chart: [
      { label: "Mon", sales: 12, profit: 5 },
      { label: "Tue", sales: 18, profit: 8 },
      { label: "Wed", sales: 15, profit: 7 },
      { label: "Thu", sales: 22, profit: 10 },
      { label: "Fri", sales: 19, profit: 8 },
      { label: "Sat", sales: 28, profit: 13 },
      { label: "Sun", sales: 24, profit: 11 },
    ],
    conversion: "6.5%",
    growth: { sales: 12.6, profit: 7.3, conversion: 0.8 },
    compare: "vs. last week",
  },
  monthly: {
    description: "Business performance in last 8 months",
    chart: [
      { label: "Jan", sales: 42, profit: 16 },
      { label: "Feb", sales: 68, profit: 26 },
      { label: "Mar", sales: 52, profit: 21 },
      { label: "Apr", sales: 76, profit: 32 },
      { label: "May", sales: 61, profit: 24 },
      { label: "Jun", sales: 83, profit: 36 },
      { label: "Jul", sales: 72, profit: 29 },
      { label: "Aug", sales: 94, profit: 42 },
    ],
    conversion: "6.8%",
    growth: { sales: 18.4, profit: 9.7, conversion: -1.2 },
    compare: "vs. last month",
  },
}

const chartConfig = {
  sales: { label: "Sales", color: "var(--chart-1)" },
  profit: { label: "Profit", color: "var(--chart-2)" },
} satisfies ChartConfig

const seriesKeys = ["sales", "profit"] as const

const formatK = (n: number) =>
  `$${Number(n.toFixed(1)).toLocaleString("en-US")}K`

function Growth({ value, compare }: { value: number; compare: string }) {
  const isUp = value >= 0
  return (
    <p
      className={cn(
        "mt-1 inline-flex items-center gap-0.5 text-[11px] font-medium",
        isUp ? "text-emerald-600" : "text-rose-500"
      )}
    >
      {isUp ? (
        <ArrowUpRight className="size-3.5" />
      ) : (
        <ArrowDownRight className="size-3.5" />
      )}
      {Math.abs(value)}%
      <span className="ml-1 font-normal text-muted-foreground">{compare}</span>
    </p>
  )
}

export default function SalesOverviewCard() {
  const [period, setPeriod] = React.useState<Period>("monthly")
  const current = periodData[period]

  const totals = React.useMemo(
    () => ({
      sales: current.chart.reduce((acc, c) => acc + c.sales, 0),
      profit: current.chart.reduce((acc, c) => acc + c.profit, 0),
    }),
    [current]
  )

  return (
    <Card className="relative overflow-hidden w-full">
      {/* Subtle grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage:
            "linear-gradient(to bottom right, black, transparent 75%)",
          WebkitMaskImage:
            "linear-gradient(to bottom right, black, transparent 75%)",
        }}
      />

      <CardContent className="relative p-6">
        {/* Header */}
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle className="text-base">Sales Overview</CardTitle>
            <CardDescription className="text-xs">
              {current.description}
            </CardDescription>
          </div>

          <Tabs value={period} onValueChange={(v) => setPeriod(v as Period)}>
            <TabsList className="h-8">
              <TabsTrigger value="today" className="px-3 text-xs">
                Today
              </TabsTrigger>
              <TabsTrigger value="weekly" className="px-3 text-xs">
                Weekly
              </TabsTrigger>
              <TabsTrigger value="monthly" className="px-3 text-xs">
                Monthly
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Stats */}
        <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs text-muted-foreground">Total Sales</p>
            <p className="mt-1 text-xl font-semibold tracking-tight tabular-nums">
              {formatK(totals.sales)}
            </p>
            <Growth value={current.growth.sales} compare={current.compare} />
          </div>

          <div>
            <p className="text-xs text-muted-foreground">Net Profit</p>
            <p className="mt-1 text-xl font-semibold tracking-tight tabular-nums">
              {formatK(totals.profit)}
            </p>
            <Growth value={current.growth.profit} compare={current.compare} />
          </div>

          <div>
            <p className="text-xs text-muted-foreground">Conversion Rate</p>
            <p className="mt-1 text-xl font-semibold tracking-tight tabular-nums">
              {current.conversion}
            </p>
            <Growth
              value={current.growth.conversion}
              compare={current.compare}
            />
          </div>
        </div>

        {/* Chart: grows to fill the card height */}
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[240px] w-full"
        >
          <BarChart
            accessibilityLayer
            data={current.chart}
            barSize={26}
            barGap={4}
          >
            <defs>
              {seriesKeys.map((key) => (
                <pattern
                  key={key}
                  id={`stripe-${key}`}
                  width="5"
                  height="5"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(-45)"
                >
                  {/* soft base tint */}
                  <rect
                    width="5"
                    height="5"
                    fill={`var(--color-${key})`}
                    fillOpacity={0.55}
                  />
                  {/* main line */}
                  <rect
                    width="1"
                    height="5"
                    fill={`var(--color-${key})`}
                    fillOpacity={1}
                  />
                  {/* faint secondary line */}
                  <rect x="2.5" width="0.6" height="5" fill="#fff" fillOpacity={0.35} />
                </pattern>
              ))}
            </defs>

            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              className="text-xs"
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  hideIndicator
                  className="min-w-0 gap-1 rounded-md px-2 py-1.5 text-xs"
                  formatter={(value, name) => (
                    <span className="flex items-center gap-3">
                      <span className="capitalize text-muted-foreground">
                        {name}
                      </span>
                      <span className="font-medium tabular-nums text-foreground">
                        {formatK(Number(value))}
                      </span>
                    </span>
                  )}
                />
              }
            />
            <Bar dataKey="sales" fill="url(#stripe-sales)" radius={4} />
            <Bar dataKey="profit" fill="url(#stripe-profit)" radius={4} />
          </BarChart>
        </ChartContainer>

        {/* Legend */}
        <div className="mt-3 flex items-center justify-center gap-5">
          {seriesKeys.map((key) => (
            <div key={key} className="flex items-center gap-2">
              <span
                className="size-3 rounded-[3px]"
                style={{
                  backgroundColor: chartConfig[key].color,
                  backgroundImage:
                    "repeating-linear-gradient(135deg, rgba(255,255,255,0.35) 0 1px, transparent 1px 3px)",
                  opacity: 0.85,
                }}
              />
              <span className="text-xs font-medium">
                {chartConfig[key].label}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}