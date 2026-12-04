import { ArrowDownRight, ArrowUpRight, LucideIcon } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const colors = {
  blue: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  green: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  orange: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  purple: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  red: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  cyan: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
}

type StatCardProps = {
  title: string
  value: string
  icon: LucideIcon
  /** e.g. "12.5%" */
  change?: string
  trend?: "up" | "down"
  /** small text next to the change, e.g. "vs last month" */
  description?: string
  color?: keyof typeof colors
}

export default function StatCardWidgets({
  title,
  value,
  icon: Icon,
  change,
  trend = "up",
  description = "vs last month",
  color = "blue",
}: StatCardProps) {
  const isUp = trend === "up"

  return (
    <Card className="stat-card-widget">
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">{title}</p>
            <h2 className="text-2xl font-semibold tracking-tight tabular-nums">
              {value}
            </h2>
          </div>

          <div
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-lg",
              colors[color]
            )}
          >
            <Icon className="size-5" />
          </div>
        </div>

        {change && (
          <div className="mt-4 flex items-center gap-2 text-xs">
            <span
              className={cn(
                "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 font-medium tabular-nums",
                isUp
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
              )}
            >
              {isUp ? (
                <ArrowUpRight className="size-3.5" />
              ) : (
                <ArrowDownRight className="size-3.5" />
              )}
              {change}
            </span>
            <span className="text-muted-foreground">{description}</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}