import {
  addDays,
  differenceInCalendarDays,
  startOfDay,
  startOfMonth,
  startOfWeek,
  subDays,
} from "date-fns"

/* -------------------------------------------------------------------------- */
/*  Types                                                                      */
/* -------------------------------------------------------------------------- */

export type Metric = "views" | "clicks" | "ctr"
export type Channel = "all" | "organic" | "paid" | "social" | "referral"
export type Device = "all" | "desktop" | "mobile" | "tablet"
export type Granularity = "day" | "week" | "month"
export type ChartType = "area" | "bar" | "line"
export type Preset = "7d" | "30d" | "90d" | "12m" | "custom"

export type ChartRow = { label: Date; value: number; prev?: number }

/* -------------------------------------------------------------------------- */
/*  Constants                                                                  */
/* -------------------------------------------------------------------------- */

export const TODAY = startOfDay(new Date())

export const PRESETS: {
  value: Exclude<Preset, "custom">
  label: string
  days: number
}[] = [
  { value: "7d", label: "7D", days: 7 },
  { value: "30d", label: "30D", days: 30 },
  { value: "90d", label: "90D", days: 90 },
  { value: "12m", label: "12M", days: 365 },
]

export const CHANNELS: { value: Channel; label: string; weight: number }[] = [
  { value: "all", label: "All channels", weight: 1 },
  { value: "organic", label: "Organic search", weight: 0.42 },
  { value: "paid", label: "Paid ads", weight: 0.26 },
  { value: "social", label: "Social media", weight: 0.21 },
  { value: "referral", label: "Referral", weight: 0.11 },
]

export const DEVICES: { value: Device; label: string; weight: number }[] = [
  { value: "all", label: "All devices", weight: 1 },
  { value: "desktop", label: "Desktop", weight: 0.52 },
  { value: "mobile", label: "Mobile", weight: 0.41 },
  { value: "tablet", label: "Tablet", weight: 0.07 },
]

export const METRICS: Record<Metric, { label: string; color: string }> = {
  views: { label: "Page views", color: "var(--chart-1)" },
  clicks: { label: "Clicks", color: "var(--chart-2)" },
  ctr: { label: "Click-through rate", color: "var(--chart-3)" },
}

/* -------------------------------------------------------------------------- */
/*  Demo data (deterministic) — replace BASE_DAYS with your API response       */
/* -------------------------------------------------------------------------- */

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

const BASE_DAYS = (() => {
  const rand = seeded(42)
  // 2 years so "previous period" works for the 12M preset
  return Array.from({ length: 730 }, (_, i) => {
    const date = subDays(TODAY, 729 - i)
    const trend = 1 + i / 730
    const weekly = [0.78, 1, 1.06, 1.08, 1.02, 0.86, 0.74][date.getDay()]
    const views = Math.round((2600 + rand() * 900) * trend * weekly)
    const clicks = Math.round(views * (0.07 + rand() * 0.05))
    return { date, views, clicks }
  })
})()

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                    */
/* -------------------------------------------------------------------------- */

const compact = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
})

export const fmtValue = (metric: Metric, v: number) =>
  metric === "ctr" ? `${v.toFixed(1)}%` : compact.format(v)

export const pct = (cur: number, prev: number) =>
  prev ? ((cur - prev) / prev) * 100 : 0

const bucketStart = (d: Date, g: Granularity) =>
  g === "week"
    ? startOfWeek(d, { weekStartsOn: 1 })
    : g === "month"
      ? startOfMonth(d)
      : d

function bucketize(from: Date, to: Date, gran: Granularity, weight: number) {
  const map = new Map<number, { date: Date; views: number; clicks: number }>()
  const fromIdx = differenceInCalendarDays(from, BASE_DAYS[0].date)
  const toIdx = differenceInCalendarDays(to, BASE_DAYS[0].date)

  for (
    let i = Math.max(fromIdx, 0);
    i <= Math.min(toIdx, BASE_DAYS.length - 1);
    i++
  ) {
    const day = BASE_DAYS[i]
    const start = bucketStart(day.date, gran)
    const key = start.getTime()
    const b = map.get(key) ?? { date: start, views: 0, clicks: 0 }
    b.views += day.views * weight
    b.clicks += day.clicks * weight
    map.set(key, b)
  }

  return [...map.values()].map((b) => ({
    date: b.date,
    views: Math.round(b.views),
    clicks: Math.round(b.clicks),
    ctr: b.views ? (b.clicks / b.views) * 100 : 0,
  }))
}

const sum = (rows: { views: number; clicks: number }[]) => {
  const views = rows.reduce((a, r) => a + r.views, 0)
  const clicks = rows.reduce((a, r) => a + r.clicks, 0)
  return { views, clicks, ctr: views ? (clicks / views) * 100 : 0 }
}

/* -------------------------------------------------------------------------- */
/*  Main query — swap the body for your API call later                         */
/* -------------------------------------------------------------------------- */

export function getAnalytics({
  from,
  to,
  granularity,
  channel,
  device,
  metric,
}: {
  from: Date
  to: Date
  granularity: Granularity
  channel: Channel
  device: Device
  metric: Metric
}) {
  const weight =
    (CHANNELS.find((c) => c.value === channel)?.weight ?? 1) *
    (DEVICES.find((d) => d.value === device)?.weight ?? 1)

  const length = differenceInCalendarDays(to, from) + 1
  const prevFrom = subDays(from, length)
  const prevTo = addDays(prevFrom, length - 1)

  const cur = bucketize(from, to, granularity, weight)
  const prev = bucketize(prevFrom, prevTo, granularity, weight)

  const chartData: ChartRow[] = cur.map((row, i) => ({
    label: row.date,
    value: row[metric],
    prev: prev[i]?.[metric],
  }))

  return { chartData, totals: sum(cur), prevTotals: sum(prev) }
}
