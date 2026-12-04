"use client"

import * as React from "react"
import { TrendingDown, TrendingUp } from "lucide-react"
import { Cell, Label, Pie, PieChart } from "recharts"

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
type DeviceKey = "desktop" | "mobile" | "tablet" | "tv" 

const devices: Record<DeviceKey, { name: string; fill: string }> = {
  desktop: { name: "Desktop", fill: "var(--chart-3)" },
  mobile: { name: "Mobile", fill: "var(--chart-2)" },
  tablet: { name: "Tablet", fill: "var(--chart-4)" },
  tv: { name: "Smart TV", fill: "var(--chart-1)" },
}

// totals match the Traffic Sources card: 11,800 / 49,000 / 144,000
const ranges: Record<
  RangeKey,
  { label: string; data: Record<DeviceKey, { sessions: number; change: number }> }
> = {
  "7d": {
    label: "Last 7 days",
    data: {
      desktop: { sessions: 6254, change: 8.1 },
      mobile: { sessions: 3540, change: 14.2 },
      tablet: { sessions: 1298, change: -2.4 },
      tv: { sessions: 472, change: 5.6 },
    },
  },
  "30d": {
    label: "Last 30 days",
    data: {
      desktop: { sessions: 25480, change: 12.8 },
      mobile: { sessions: 15190, change: 8.4 },
      tablet: { sessions: 5390, change: -2.1 },
      tv: { sessions: 1960, change: 6.8 },
    },
  },
  "90d": {
    label: "Last 90 days",
    data: {
      desktop: { sessions: 73440, change: 9.6 },
      mobile: { sessions: 46080, change: 11.3 },
      tablet: { sessions: 15840, change: -3.5 },
      tv: { sessions: 5760, change: 4.2 },
    },
  },
}

const chartConfig = {
  sessions: { label: "Sessions" },
} satisfies ChartConfig

export default function SessionsDeviceChart() {
  const [range, setRange] = React.useState<RangeKey>("30d")

  const { data, total } = React.useMemo(() => {
    const entries = ranges[range].data
    const total = Object.values(entries).reduce((a, b) => a + b.sessions, 0)
    const data = (Object.keys(entries) as DeviceKey[]).map((key) => ({
      id: key,
      name: devices[key].name,
      fill: devices[key].fill,
      sessions: entries[key].sessions,
      change: entries[key].change,
      share: Number(((entries[key].sessions / total) * 100).toFixed(1)),
    }))
    return { data, total }
  }, [range])

  return (
    <Card className="flex flex-col w-full">
      <CardHeader className="flex-row items-start justify-between gap-4 border-0 pb-3">
        <div className="space-y-0">
          <CardTitle className="text-lg font-semibold">Sessions by Device</CardTitle>
          <CardDescription>Device usage · {ranges[range].label}</CardDescription>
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

      <CardContent className="flex flex-1 flex-col gap-4">
        {/* donut */}
        <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[210px]">
          <PieChart>
            <defs>
              {data.map((d) => (
                <pattern
                  key={d.id}
                  id={`device-${d.id}`}
                  width="6"
                  height="6"
                  patternUnits="userSpaceOnUse"
                >
                  {/* tinted background + same-color dots */}
                  <rect width="6" height="6" fill={d.fill} fillOpacity={0.14} />
                  <circle cx="3" cy="3" r="1" fill={d.fill} fillOpacity={0.45} />
                </pattern>
              ))}
            </defs>

            <ChartTooltip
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

            <Pie
              data={data}
              dataKey="sessions"
              nameKey="name"
              innerRadius={75}
              outerRadius={96}
              paddingAngle={3}
              cornerRadius={4}
              strokeWidth={1.5}
            >
              {data.map((d) => (
                <Cell key={d.id} fill={`url(#device-${d.id})`} stroke={d.fill} />
              ))}

              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    const cx = viewBox.cx ?? 0
                    const cy = viewBox.cy ?? 0
                    return (
                      <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle">
                        <tspan
                          x={cx}
                          y={cy - 4}
                          className="fill-foreground text-2xl font-semibold tabular-nums"
                        >
                          {total.toLocaleString()}
                        </tspan>
                        <tspan x={cx} y={cy + 16} className="fill-muted-foreground text-xs">
                          Sessions
                        </tspan>
                      </text>
                    )
                  }
                  return null
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>

       
      </CardContent>
       {/* legend with breakdown */}
        <ul className="divide-y border-t">
          {data.map((d) => {
            const up = d.change >= 0
            const Delta = up ? TrendingUp : TrendingDown
            return (
              <li key={d.id} className="flex items-center gap-3 py-2.5 text-sm px-6">
                <span
                  className="size-3 shrink-0 rounded-[4px] border-[1.5px]"
                  style={{
                    borderColor: d.fill,
                    backgroundColor: `color-mix(in oklab, ${d.fill} 15%, transparent)`,
                  }}
                />
                <span className="flex-1 font-medium">{d.name}</span>
                <span className="tabular-nums text-muted-foreground">
                  {d.sessions.toLocaleString()}
                </span>
                <span className="w-12 text-right font-medium tabular-nums">{d.share}%</span>
                <span
                  className={cn(
                    "inline-flex w-16 items-center justify-end gap-0.5 text-xs font-medium tabular-nums",
                    up ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
                  )}
                >
                  <Delta className="size-3" />
                  {up ? "+" : "−"}
                  {Math.abs(d.change)}%
                </span>
              </li>
            )
          })}
        </ul>
    </Card>
  )
}