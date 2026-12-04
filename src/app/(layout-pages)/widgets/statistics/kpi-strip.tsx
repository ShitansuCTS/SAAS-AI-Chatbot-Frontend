import {
  DollarSign,
  Eye,
  Percent,
  TrendingDown,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react"

import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type Kpi = {
  label: string
  value: string
  change: number
  icon: LucideIcon
  progress: number
  goal: string
}

const kpis: Kpi[] = [
  { label: "Conversion Rate", value: "3.4%", change: 0.6, icon: Percent, progress: 68, goal: "of 5% target" },
  { label: "Active Users", value: "3,250", change: 12.5, icon: Users, progress: 81, goal: "of 4,000 goal" },
  { label: "Total Revenue", value: "$1,250.00", change: 12.5, icon: DollarSign, progress: 50, goal: "of $2,500 goal" },
  { label: "Total Visitors", value: "25,300", change: -8.4, icon: Eye, progress: 84, goal: "of 30,000 goal" },
]

export function KpiStrip({ className }: { className?: string }) {
  return (
    <Card className={cn("gap-0 overflow-hidden py-0", className)}>
      {/* gap-px + bg-border = hairline dividers that work at every breakpoint */}
      <div className="grid gap-px bg-border sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map(({ label, value, change, icon: Icon, progress, goal }) => {
          const up = change >= 0
          const Delta = up ? TrendingUp : TrendingDown

          return (
            <div key={label} className="bg-card p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{label}</p>
                <Icon className="size-4 text-muted-foreground" />
              </div>

              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-semibold tracking-tight tabular-nums">
                  {value}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 text-xs font-medium tabular-nums",
                    up ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
                  )}
                >
                  <Delta className="size-3.5" />
                  {up ? "+" : "−"}
                  {Math.abs(change)}%
                </span>
              </div>

              <div className="mt-4 space-y-1.5">
                <div
                  role="progressbar"
                  aria-valuenow={progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${label} progress`}
                  className="h-1.5 overflow-hidden rounded-full bg-muted"
                >
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  {progress}% {goal}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}