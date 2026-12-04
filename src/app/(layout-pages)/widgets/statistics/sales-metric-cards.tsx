import {
  ArrowDownRight,
  ArrowUpRight,
  ReceiptText,
  ShoppingBag,
  Wallet,
  type LucideIcon,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type Metric = {
  label: string
  value: string
  change: string
  trend: "up" | "down"
  previous: string
  icon: LucideIcon
  iconClass: string
}

const metrics: Metric[] = [
  {
    label: "Revenue",
    value: "$20K",
    change: "63.7%",
    trend: "up",
    previous: "$12K",
    icon: Wallet,
    iconClass: "bg-emerald-500/10 text-emerald-600",
  },
  {
    label: "Orders",
    value: "33",
    change: "120%",
    trend: "up",
    previous: "15",
    icon: ShoppingBag,
    iconClass: "bg-blue-500/10 text-blue-600",
  },
  {
    label: "Avg order value",
    value: "$598.81",
    change: "25.6%",
    trend: "down",
    previous: "$804.59",
    icon: ReceiptText,
    iconClass: "bg-amber-500/10 text-amber-600",
  },
]

export default function SalesMetricCards() {
  return (
    <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {metrics.map((m) => {
        const isUp = m.trend === "up"

        return (
          <Card key={m.label}>
            <CardContent className="p-6">
              {/* Icon + trend */}
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "flex size-9 items-center justify-center rounded-lg",
                    m.iconClass
                  )}
                >
                  <m.icon className="size-4.5" />
                </span>

                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium tabular-nums",
                    isUp
                      ? "bg-emerald-500/10 text-emerald-600"
                      : "bg-rose-500/10 text-rose-600"
                  )}
                >
                  {isUp ? (
                    <ArrowUpRight className="size-3.5" />
                  ) : (
                    <ArrowDownRight className="size-3.5" />
                  )}
                  {m.change}
                </span>
              </div>

              {/* Label + value */}
              <p className="mt-4 text-sm text-muted-foreground">{m.label}</p>
              <p className="mt-0.5 text-2xl font-semibold tracking-tight tabular-nums">
                {m.value}
              </p>

              {/* Comparison */}
              <p className="mt-3 border-t pt-3 text-xs text-muted-foreground">
                Vs previous period:{" "}
                <span className="font-medium tabular-nums text-foreground">
                  {m.previous}
                </span>
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}