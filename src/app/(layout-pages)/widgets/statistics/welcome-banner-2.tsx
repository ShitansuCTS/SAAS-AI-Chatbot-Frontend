
"use client"

import {
  ArrowDownToLine,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Package,
  RefreshCw,
  ShoppingCart,
  Store,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const stats = [
  {
    label: "Today's sales",
    value: "$12,840",
    trend: "+18.6%",
  },
  {
    label: "New orders",
    value: "248",
    trend: "+12.4%",
  },
  {
    label: "Store visitors",
    value: "3,642",
    trend: "Live",
  },
]

const activities = [
  {
    label: "Orders to fulfill",
    value: "18",
    icon: ShoppingCart,
    iconClass: "bg-amber-500/10 text-amber-600",
  },
  {
    label: "Low-stock products",
    value: "7",
    icon: Package,
    iconClass: "bg-rose-500/10 text-rose-600",
  },
  {
    label: "Pending returns",
    value: "3",
    icon: RefreshCw,
    iconClass: "bg-blue-500/10 text-blue-600",
  },
]

export default function WelcomeBanner2() {
  const currentDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date())

  return (
    <Card className="relative overflow-hidden">
      {/* Subtle grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage:
            "linear-gradient(to bottom right, black, transparent 75%)",
          WebkitMaskImage:
            "linear-gradient(to bottom right, black, transparent 75%)",
        }}
      />

      <CardContent className="relative p-5 sm:p-6 lg:p-8">
        {/* Welcome heading and actions */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="gap-1.5 font-medium">
                <Store className="size-3.5" />
                Store overview
              </Badge>

              <Badge variant="outline" className="gap-1.5 font-normal">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                Store active
              </Badge>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight sm:text-2xl">
              Welcome back, David!
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Your store is performing well today. Sales are up{" "}
              <span className="font-semibold text-foreground">
                18.6%
              </span>{" "}
              compared to last month. You have a few orders and inventory
              updates that need your attention.
            </p>
          </div>

          {/* Dashboard actions */}
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Button variant="outline" className="gap-2">
              <ArrowDownToLine className="size-4" />
              Export report
            </Button>

            <Button className="gap-2">
              <RefreshCw className="size-4" />
              Refresh data
            </Button>
          </div>
        </div>

        {/* Sales metrics */}
        <div className="mt-7 flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-0">
            {stats.map((stat, index) => (
              <div key={stat.label} className="flex items-center">
                {index > 0 && (
                  <Separator
                    orientation="vertical"
                    className="mr-5 hidden h-11 sm:block"
                  />
                )}

                <div className="min-w-0 sm:pr-6">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {stat.label}
                  </p>

                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <p className="text-xl font-semibold tracking-tight tabular-nums">
                      {stat.value}
                    </p>

                    {index < 2 ? (
                      <span className="inline-flex items-center gap-0.5 text-xs font-medium text-emerald-600">
                        <ArrowUpRight className="size-3.5" />
                        {stat.trend}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <span className="size-1.5 rounded-full bg-emerald-500" />
                        {stat.trend}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Store activity summary */}
          <div className="grid gap-3 border-t pt-4 sm:grid-cols-3 xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0">
            {activities.map((activity) => {
              const Icon = activity.icon

              return (
                <div
                  key={activity.label}
                  className="flex items-center gap-2.5"
                >
                  <div
                    className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${activity.iconClass}`}
                  >
                    <Icon className="size-4" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-lg font-semibold leading-none tabular-nums">
                      {activity.value}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {activity.label}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Store status footer */}
        <div className="mt-6 flex flex-col gap-2 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
            <span>
              Your storefront is running smoothly.
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock3 className="size-3.5" />
            <span>{currentDate}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}