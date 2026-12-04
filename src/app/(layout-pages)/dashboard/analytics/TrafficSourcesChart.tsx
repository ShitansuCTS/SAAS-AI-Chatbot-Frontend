"use client"

import * as React from "react"
import { TrendingDown, TrendingUp } from "lucide-react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Rectangle,
  XAxis,
  YAxis,
} from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

type RangeKey = "7d" | "30d" | "90d"
type ChannelKey = "organic" | "direct" | "referral" | "social" | "email" | "other"

const channels: Record<ChannelKey, { short: string; name: string; fill: string }> = {
  organic: { short: "Organic", name: "Organic Search", fill: "var(--chart-1)" },
  direct: { short: "Direct", name: "Direct", fill: "var(--chart-2)" },
  referral: { short: "Referral", name: "Referral", fill: "var(--chart-3)" },
  social: { short: "Social", name: "Social", fill: "var(--chart-4)" },
  email: { short: "Email", name: "Email", fill: "var(--chart-5)" },
  other: { short: "Other", name: "Other", fill: "var(--muted-foreground)" },
}

const ranges: Record<
  RangeKey,
  { label: string; days: number; previous: number; sessions: Record<ChannelKey, number> }
> = {
  "7d": {
    label: "Last 7 days",
    days: 7,
    previous: 10950,
    sessions: { organic: 4580, direct: 3060, referral: 2010, social: 1010, email: 650, other: 490 },
  },
  "30d": {
    label: "Last 30 days",
    days: 30,
    previous: 52300,
    sessions: { organic: 18240, direct: 12380, referral: 8210, social: 4950, email: 3120, other: 2100 },
  },
  "90d": {
    label: "Last 90 days",
    days: 90,
    previous: 131500,
    sessions: { organic: 52900, direct: 36400, referral: 24100, social: 15200, email: 9300, other: 6100 },
  },
}

const chartConfig = {
  share: { label: "Share of sessions" },
} satisfies ChartConfig

// subtle tint + same-color dots + solid same-color border
function DottedBar(props: unknown) {
  const p = props as React.ComponentProps<typeof Rectangle> & {
    payload: { id: string }
  }
  return (
    <g>
      <Rectangle {...p} fillOpacity={0.12} stroke={p.fill} strokeWidth={1.5} />
      <Rectangle {...p} fill={`url(#dots-${p.payload.id})`} fillOpacity={1} stroke="none" />
    </g>
  )
}

export default function TrafficSourcesChart() {
  const [range, setRange] = React.useState<RangeKey>("30d")
  const current = ranges[range]

  const { data, total, delta, top } = React.useMemo(() => {
    const total = Object.values(current.sessions).reduce((a, b) => a + b, 0)
    const data = (Object.keys(current.sessions) as ChannelKey[])
      .map((key) => ({
        id: key, // <- new
        source: channels[key].short,
        name: channels[key].name,
        fill: channels[key].fill,
        sessions: current.sessions[key],
        share: Number(((current.sessions[key] / total) * 100).toFixed(1)),
      }))
      .sort((a, b) => b.sessions - a.sessions)
    const delta = Number((((total - current.previous) / current.previous) * 100).toFixed(1))
    return { data, total, delta, top: data[0] }
  }, [current])

  const up = delta >= 0
  const DeltaIcon = up ? TrendingUp : TrendingDown

  return (
    <Card className="w-full">
      <CardHeader className="flex-row items-start justify-between gap-4 border-0 pb-3">
        <div className="space-y-0">
          <CardTitle className="text-lg font-semibold">Traffic Sources</CardTitle>
          <CardDescription>Sessions by channel · {current.label}</CardDescription>
        </div>

        <Select value={range} onValueChange={(v) => setRange(v as RangeKey)}>
          <SelectTrigger className="h-8 w-[130px] text-xs" aria-label="Select time range">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end">
            {(Object.keys(ranges) as RangeKey[]).map((key) => (
              <SelectItem key={key} value={key} className="text-xs">
                {ranges[key].label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </CardHeader>

      <CardContent className="space-y-4">

        {/* chart */}
        <ChartContainer config={chartConfig} className="aspect-auto h-[290px] w-full">
          <BarChart
            data={data}
            margin={{ top: 24, right: 8, left: 0, bottom: 0 }}
            barCategoryGap="28%"
          >
            <defs>
              {data.map((d) => (
                <pattern
                  key={d.id}
                  id={`dots-${d.id}`}
                  width="6"
                  height="6"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="3" cy="3" r="1" fill={d.fill} fillOpacity={0.45} />
                </pattern>
              ))}
            </defs>

            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="source"
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              tick={{ fontSize: 12 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              domain={[0, 50]}
              ticks={[0, 10, 20, 30, 40, 50]}
              tickFormatter={(v) => `${v}%`}
              tick={{ fontSize: 12 }}
              width={40}
            />

            <ChartTooltip
              cursor={{ fill: "var(--muted)", opacity: 0.4 }}
              content={
                <ChartTooltipContent
                  hideLabel
                  formatter={(_value, _name, item) => (
                    <>
                      <div
                        className="size-2.5 shrink-0 rounded-[2px]"
                        style={{ background: item.payload.fill }}
                      />
                      <span className="text-muted-foreground">{item.payload.name}</span>
                      <span className="ml-auto font-mono font-medium tabular-nums">
                        {item.payload.sessions.toLocaleString()}{" "}
                        <span className="text-muted-foreground">({item.payload.share}%)</span>
                      </span>
                    </>
                  )}
                />
              }
            />

            <Bar dataKey="share" radius={[6, 6, 0, 0]} maxBarSize={44} shape={DottedBar}>
              <LabelList
                dataKey="share"
                position="top"
                offset={8}
                formatter={(v: number) => `${v}%`}
                className="fill-foreground text-xs font-semibold"
              />
              {data.map((d) => (
                <Cell key={d.name} fill={d.fill} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>

        {/* summary stats */}
        <div className="grid grid-cols-3 divide-x rounded-lg border">
          <div className="px-3 py-2.5">
            <p className="text-xs text-muted-foreground">Total sessions</p>
            <div className="mt-0.5 flex flex-wrap items-baseline gap-x-1.5">
              <span className="text-base font-semibold tabular-nums">
                {total.toLocaleString()}
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-0.5 text-xs font-medium tabular-nums",
                  up ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
                )}
              >
                <DeltaIcon className="size-3" />
                {up ? "+" : "−"}
                {Math.abs(delta)}%
              </span>
            </div>
          </div>

          <div className="px-3 py-2.5">
            <p className="text-xs text-muted-foreground">Top channel</p>
            <div className="mt-0.5 flex flex-wrap items-baseline gap-x-1.5">
              <span className="text-base font-semibold">{top.source}</span>
              <span className="text-xs tabular-nums text-muted-foreground">{top.share}%</span>
            </div>
          </div>

          <div className="px-3 py-2.5">
            <p className="text-xs text-muted-foreground">Avg. per day</p>
            <span className="mt-0.5 block text-base font-semibold tabular-nums">
              {Math.round(total / current.days).toLocaleString()}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}