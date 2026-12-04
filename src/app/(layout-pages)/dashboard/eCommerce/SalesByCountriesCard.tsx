"use client"

import { useMemo, useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Download,
  EllipsisVertical,
  FileSpreadsheet,
  RefreshCw,
} from "lucide-react"
import { cn } from "@/lib/utils"

type CountrySales = {
  country: string
  sales: number // in thousands, base = last 30 days
  change: number
  trend: "up" | "down"
  flag: string
}

const salesByCountry: CountrySales[] = [
  { country: "United States", sales: 12340, change: 18.6, trend: "up", flag: "https://flagcdn.com/w40/us.png" },
  { country: "China", sales: 5890, change: 6.4, trend: "down", flag: "https://flagcdn.com/w40/cn.png" },
  { country: "Brazil", sales: 3210, change: 7.9, trend: "up", flag: "https://flagcdn.com/w40/br.png" },
  { country: "Germany", sales: 2675, change: 9.7, trend: "up", flag: "https://flagcdn.com/w40/de.png" },
  { country: "United Kingdom", sales: 2430, change: 12.4, trend: "up", flag: "https://flagcdn.com/w40/gb.png" },
  { country: "India", sales: 1275, change: 15.3, trend: "up", flag: "https://flagcdn.com/w40/in.png" },
  { country: "France", sales: 1145, change: 11.2, trend: "up", flag: "https://flagcdn.com/w40/fr.png" },
  { country: "Australia", sales: 980, change: 3.8, trend: "down", flag: "https://flagcdn.com/w40/au.png" },
]

// Demo only: replace with real data from your API per period
const periods = {
  "7d": { label: "Last 7 days", factor: 0.25 },
  "30d": { label: "Last 30 days", factor: 1 },
  "90d": { label: "Last 90 days", factor: 2.8 },
  "12m": { label: "Last 12 months", factor: 11 },
} as const

type PeriodKey = keyof typeof periods
type SortKey = "sales" | "growth" | "name"

const formatK = (n: number) => `$${Math.round(n).toLocaleString("en-US")}k`
const formatTotal = (n: number) => `$${(n / 1000).toFixed(1)}M`

const itemCls = "text-xs"

export default function SalesByCountriesCard() {
  const [period, setPeriod] = useState<PeriodKey>("30d")
  const [sortBy, setSortBy] = useState<SortKey>("sales")

  const { rows, total } = useMemo(() => {
    const factor = periods[period].factor
    const scaled = salesByCountry.map((c) => ({ ...c, sales: c.sales * factor }))
    const total = scaled.reduce((sum, c) => sum + c.sales, 0)

    const sorted = [...scaled].sort((a, b) => {
      if (sortBy === "growth") return b.change - a.change
      if (sortBy === "name") return a.country.localeCompare(b.country)
      return b.sales - a.sales
    })

    return { rows: sorted.slice(0, 6), total }
  }, [period, sortBy])

  return (
    <Card className="w-full">
      <CardContent className="p-6 pb-0">
        {/* Header */}
        <div className="mb-4 flex items-start justify-between">
          <div>
            <CardTitle className="text-base">Sales by Countries</CardTitle>
            <CardDescription className="text-xs">
              {periods[period].label}
            </CardDescription>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="-mr-2 size-8 rounded-full [&_svg]:size-4"
              >
                <EllipsisVertical />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                Time period
              </DropdownMenuLabel>
              <DropdownMenuRadioGroup
                value={period}
                onValueChange={(v) => setPeriod(v as PeriodKey)}
              >
                {(Object.keys(periods) as PeriodKey[]).map((key) => (
                  <DropdownMenuRadioItem key={key} value={key} className={itemCls}>
                    {periods[key].label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>

              <DropdownMenuSeparator />

              <DropdownMenuLabel className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                Sort by
              </DropdownMenuLabel>
              <DropdownMenuRadioGroup
                value={sortBy}
                onValueChange={(v) => setSortBy(v as SortKey)}
              >
                <DropdownMenuRadioItem value="sales" className={itemCls}>
                  Highest sales
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="growth" className={itemCls}>
                  Fastest growth
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="name" className={itemCls}>
                  Country name
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>

              <DropdownMenuSeparator />

              <DropdownMenuItem className={itemCls}>
                <BarChart3 />
                View detailed report
              </DropdownMenuItem>
              <DropdownMenuItem className={itemCls}>
                <Download />
                Download report
              </DropdownMenuItem>
              <DropdownMenuItem className={itemCls}>
                <FileSpreadsheet />
                Export as CSV
              </DropdownMenuItem>
              <DropdownMenuItem className={itemCls}>
                <RefreshCw />
                Refresh data
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Total */}
        <div className="mb-4 rounded-lg border bg-muted/40 px-3 py-2.5">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Total sales
          </p>
          <p className="text-xl font-semibold tracking-tight tabular-nums">
            {formatTotal(total)}
          </p>
        </div>
</CardContent>

      <ScrollArea className="h-[310px] px-6">
        {/* Country list */}
        <div className="space-y-3.5">
          {rows.map((item) => {
            const share = (item.sales / total) * 100
            const isUp = item.trend === "up"

            return (
              <div key={item.country} className="space-y-1.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <img
                      src={item.flag}
                      alt={item.country}
                      className="size-7 shrink-0 rounded-full border object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-medium leading-tight">
                        {item.country}
                      </p>
                      <p className="text-[11px] tabular-nums text-muted-foreground">
                        {formatK(item.sales)}
                      </p>
                    </div>
                  </div>

                  <span
                    className={cn(
                      "inline-flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-medium tabular-nums",
                      isUp
                        ? "bg-emerald-500/10 text-emerald-600"
                        : "bg-rose-500/10 text-rose-600"
                    )}
                  >
                    {isUp ? (
                      <ArrowUpRight className="size-3" />
                    ) : (
                      <ArrowDownRight className="size-3" />
                    )}
                    {item.change}%
                  </span>
                </div>

                {/* Share of total */}
                <div className="flex items-center gap-2.5">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${share}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-[11px] tabular-nums text-muted-foreground">
                    {share.toFixed(0)}%
                  </span>
                </div>
              </div>
            )
          })}
        </div>
        </ScrollArea>

      <CardFooter>
        <Button variant="outline" className="mt-4 w-full h-9">
          View all countries
        </Button>
      </CardFooter>
      
    </Card>
  )
}