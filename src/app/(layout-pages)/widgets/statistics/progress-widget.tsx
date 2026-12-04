import { ArrowDownRight, ArrowUpRight, LucideIcon } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const colors = {
  cyan: {
    icon: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900 dark:text-cyan-300",
    bar: "bg-cyan-500",
    track: "bg-cyan-500/15",
    pattern: "text-cyan-500",
  },
  rose: {
    icon: "bg-rose-100 text-rose-600 dark:bg-rose-900 dark:text-rose-300",
    bar: "bg-rose-500",
    track: "bg-rose-500/15",
    pattern: "text-rose-500",
  },
  blue: {
    icon: "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300",
    bar: "bg-blue-500",
    track: "bg-blue-500/15",
    pattern: "text-blue-500",
  },
  green: {
    icon: "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300",
    bar: "bg-green-500",
    track: "bg-green-500/15",
    pattern: "text-green-500",
  },
  orange: {
    icon: "bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300",
    bar: "bg-orange-500",
    track: "bg-orange-500/15",
    pattern: "text-orange-500",
  },
  purple: {
    icon: "bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300",
    bar: "bg-purple-500",
    track: "bg-purple-500/15",
    pattern: "text-purple-500",
  },
}

type IconColorWidgetProps = {
  title: string
  value: string
  icon: LucideIcon
  /** 0 - 100 */
  progress: number
  /** label under the bar, e.g. "of monthly goal" */
  progressLabel?: string
  /** e.g. "12.5%" */
  change?: string
  trend?: "up" | "down"
  /** text next to the change, e.g. "vs last month" */
  description?: string
  color?: keyof typeof colors
}

export default function ProgressWidget({
  title,
  value,
  icon: Icon,
  progress,
  progressLabel = "of monthly goal",
  change,
  trend = "up",
  description = "vs last month",
  color = "blue",
}: IconColorWidgetProps) {
  const c = colors[color]
  const isUp = trend === "up"
  const pct = Math.min(Math.max(progress, 0), 100)

  return (
    <Card className="relative w-full overflow-hidden rounded-xl shadow-sm">
      {/* Dot pattern, fades out toward the left */}
      <div
        aria-hidden
        className={cn("pointer-events-none absolute inset-0 opacity-[0.18]", c.pattern)}
        style={{
          backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "14px 14px",
          maskImage: "linear-gradient(to bottom left, black, transparent 65%)",
          WebkitMaskImage: "linear-gradient(to bottom left, black, transparent 65%)",
        }}
      />

      <CardContent className="relative p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-lg",
                c.icon
              )}
            >
              <Icon className="size-5" />
            </div>
            <div>
              <p className="text-lg font-semibold tabular-nums">{value}</p>
              <p className="text-xs text-muted-foreground">{title}</p>
            </div>
          </div>

          {change && (
            <span
              className={cn(
                "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-medium tabular-nums",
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
          )}
        </div>

        {/* Progress */}
        <div className="mt-4">
          <div
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${title} progress`}
            className={cn("h-1 w-full overflow-hidden rounded-full", c.track)}
          >
            <div
              className={cn("h-full rounded-full transition-all duration-700", c.bar)}
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>
              <span className="font-medium text-foreground tabular-nums">{pct}%</span>{" "}
              {progressLabel}
            </span>
            {change && <span>{description}</span>}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}