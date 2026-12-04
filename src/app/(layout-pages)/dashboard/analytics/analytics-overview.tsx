"use client"

import * as React from "react"
import { format, subDays } from "date-fns"
import type { DateRange } from "react-day-picker"
import { ArrowDownRight, ArrowUpRight, CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import AnalyticsChart from "./analytics-chart"
import AnalyticsFilters from "./analytics-filters"
import {
  CHANNELS,
  DEVICES,
  METRICS,
  PRESETS,
  TODAY,
  getAnalytics,
  pct,
  type Channel,
  type ChartType,
  type Device,
  type Granularity,
  type Metric,
  type Preset,
} from "./analytics-data"

export default function AnalyticsOverview() {
  const [preset, setPreset] = React.useState<Preset>("30d")
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: subDays(TODAY, 29),
    to: TODAY,
  })
  const [metric, setMetric] = React.useState<Metric>("views")
  const [channel, setChannel] = React.useState<Channel>("all")
  const [device, setDevice] = React.useState<Device>("all")
  const [granularity, setGranularity] = React.useState<Granularity>("day")
  const [chartType, setChartType] = React.useState<ChartType>("area")
  const [compare, setCompare] = React.useState(true)

  const applyPreset = (value: Preset) => {
    setPreset(value)
    const p = PRESETS.find((x) => x.value === value)
    if (p) setRange({ from: subDays(TODAY, p.days - 1), to: TODAY })
  }

  const reset = () => {
    applyPreset("30d")
    setMetric("views")
    setChannel("all")
    setDevice("all")
    setGranularity("day")
    setChartType("area")
    setCompare(true)
  }

  const from = range?.from ?? subDays(TODAY, 29)
  const to = range?.to ?? range?.from ?? TODAY

  const { chartData, totals, prevTotals } = React.useMemo(
    () => getAnalytics({ from, to, granularity, channel, device, metric }),
    [from, to, granularity, channel, device, metric]
  )

  return (
    <Card className="w-full overflow-hidden">
      {/* ------------------------------ Header ------------------------------ */}
      <CardHeader className="flex flex-col gap-4 border-b pb-2 px-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-1">
          <CardTitle className="text-xl font-semibold tracking-tight">
            Traffic &amp; Engagement
          </CardTitle>
          <CardDescription>
            {format(from, "MMM d, yyyy")} – {format(to, "MMM d, yyyy")} ·{" "}
            {CHANNELS.find((c) => c.value === channel)?.label} ·{" "}
            {DEVICES.find((d) => d.value === device)?.label}
          </CardDescription>
        </div>

        {/* Date presets + custom range */}
        <div className="flex flex-wrap items-center gap-2">
          <ToggleGroup
            type="single"
            variant="outline"
            size="sm"
            value={preset}
            onValueChange={(v) => v && applyPreset(v as Preset)}
          >
            {PRESETS.map((p) => (
              <ToggleGroupItem key={p.value} value={p.value} className="px-3">
                {p.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={preset === "custom" ? "secondary" : "outline"}
                size="sm"
                className="gap-2 font-normal"
              >
                <CalendarIcon className="size-4 opacity-60" />
                {preset === "custom" ? "Custom range" : "Custom"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                mode="range"
                numberOfMonths={2}
                defaultMonth={subDays(to, 30)}
                selected={range}
                onSelect={(r) => {
                  setRange(r)
                  setPreset("custom")
                }}
                disabled={{ after: TODAY }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      </CardHeader>

      {/* --------------------------- KPI metric tabs ------------------------- */}
      <div className="grid grid-cols-1 divide-y border-b sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {(Object.keys(METRICS) as Metric[]).map((m) => {
          const delta = pct(totals[m], prevTotals[m])
          const up = delta >= 0
          const active = metric === m
          return (
            <button
              key={m}
              type="button"
              onClick={() => setMetric(m)}
              aria-pressed={active}
              className={cn(
                "relative flex flex-col gap-1 px-6 py-4 text-left transition-colors hover:bg-muted/50",
                active && "bg-muted/40"
              )}
            >
              <span className="text-sm text-muted-foreground">
                {METRICS[m].label}
              </span>
              <span className="flex items-baseline gap-2">
                <span className="text-2xl font-semibold tabular-nums">
                  {m === "ctr"
                    ? `${totals[m].toFixed(1)}%`
                    : totals[m].toLocaleString()}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center text-xs font-medium",
                    up ? "text-emerald-600" : "text-red-600"
                  )}
                >
                  {up ? (
                    <ArrowUpRight className="size-3.5" />
                  ) : (
                    <ArrowDownRight className="size-3.5" />
                  )}
                  {Math.abs(delta).toFixed(1)}%
                </span>
              </span>
              {active && (
                <span
                  className="absolute inset-x-0 bottom-0 h-0.5"
                  style={{ background: METRICS[m].color }}
                />
              )}
            </button>
          )
        })}
      </div>

      {/* ------------------------------ Filters ------------------------------ */}
      <AnalyticsFilters
        channel={channel}
        device={device}
        granularity={granularity}
        chartType={chartType}
        compare={compare}
        onChannelChange={setChannel}
        onDeviceChange={setDevice}
        onGranularityChange={setGranularity}
        onChartTypeChange={setChartType}
        onCompareChange={setCompare}
        onReset={reset}
      />

      {/* ------------------------------- Chart ------------------------------- */}
      <CardContent className="px-2 pb-4 pt-6 sm:px-6">
        <AnalyticsChart
          data={chartData}
          metric={metric}
          granularity={granularity}
          chartType={chartType}
          compare={compare}
        />
      </CardContent>
    </Card>
  )
}
