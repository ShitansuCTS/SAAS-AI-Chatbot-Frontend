"use client"

import { PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer } from "recharts"
import { ArrowDownRight, ArrowUpRight, LucideIcon, TrendingUp } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface RadialStatCardProps {
  title: string
  subtitle?: string
  /** current value */
  value: number
  /** value that equals a full ring (default 100) */
  max?: number
  /** shown after the number, e.g. "%" */
  valueSuffix?: string
  /** text under the number, e.g. "of $60k goal" */
  label: string
  /** "up" | "down" decides arrow and color */
  trend?: "up" | "down"
  /** e.g. "12.5%". When empty, shows "Up" / "Down" */
  trendValue?: string
  footerText?: string
  /** header icon */
  icon?: LucideIcon
  /** any CSS color, e.g. "#3b82f6" */
  color?: string
}

export default function RadialStatCard({
  title,
  subtitle = "October 2026",
  value,
  max = 100,
  valueSuffix = "",
  label,
  trend = "up",
  trendValue,
  footerText = "Performance vs last period",
  icon: Icon = TrendingUp,
  color = "#3b82f6",
}: RadialStatCardProps) {
  const isUp = trend === "up"
  const data = [{ name: label, value }]

  return (
    <Card className="w-full rounded-xl shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-0">
        <div className="space-y-1">
          <CardTitle className="text-base font-semibold leading-none">{title}</CardTitle>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <div className="rounded-full bg-muted p-2 text-muted-foreground">
          <Icon className="size-4" />
        </div>
      </CardHeader>

      <CardContent className="pb-6">
        {/* Chart */}
        <div className="relative mx-auto h-52 w-full max-w-xs">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              data={data}
              cx="50%"
              cy="58%"
              startAngle={210}
              endAngle={-30}
              innerRadius="85%"
              outerRadius="100%"
              barSize={10}
            >
              <PolarAngleAxis type="number" domain={[0, max]} tick={false} />
              <RadialBar
                dataKey="value"
                cornerRadius={999}
                fill={color}
                background={{ fill: color, fillOpacity: 0.12 }}
              />
            </RadialBarChart>
          </ResponsiveContainer>

          {/* Center text, aligned to the same cy */}
          <div className="pointer-events-none absolute inset-x-0 top-[58%] flex -translate-y-1/2 flex-col items-center px-16 text-center">
            <span className="text-3xl font-semibold tabular-nums tracking-tight">
              {value.toLocaleString()}
              {valueSuffix && (
                <span className="ml-0.5 text-xl font-medium text-muted-foreground">
                  {valueSuffix}
                </span>
              )}
            </span>
            <span className="mt-1 text-sm leading-snug text-muted-foreground">{label}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t pt-4 text-sm">
          <span className="text-muted-foreground">{footerText}</span>
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium tabular-nums",
              isUp
                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
            )}
          >
            {trendValue ?? (isUp ? "Up" : "Down")}
            {isUp ? (
              <ArrowUpRight className="size-3.5" />
            ) : (
              <ArrowDownRight className="size-3.5" />
            )}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}