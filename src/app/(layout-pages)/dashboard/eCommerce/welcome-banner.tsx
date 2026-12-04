
"use client"

import {
  ArrowToBottom,
  CheckCircle, 
  Clock3,
  Package,
  RefreshCw,
  ShoppingBagAlt,
  Store,
} from "@boxicons/react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import WelcomeStatsCards from "./welcome-stats-cards"


const activities = [
  {
    label: "Orders to fulfill",
    value: "18",
    icon: ShoppingBagAlt,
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

export default function WelcomeBanner() {
  const currentDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date())

  return (
    <Card className="relative overflow-hidden">
      {/* Dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(var(--border) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 20% 15%, black 40%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 20% 15%, black 40%, transparent 85%)",
        }}
      />

      {/* Soft accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-primary/10 blur-3xl"
      />

      <CardContent className="relative p-6">
        {/* Welcome heading and actions */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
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
              Welcome back, Alex!
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Your store is performing well today. Sales are up{" "}
              <span className="font-semibold text-foreground">18.6%</span>{" "}
              compared to last month. You have a few orders and inventory
              updates that need your attention.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Button variant="outline" className="gap-2">
              <ArrowToBottom className="size-4" />
              Export report
            </Button>

            <Button className="gap-2">
              <RefreshCw className="size-4" />
              Refresh data
            </Button>
          </div>
        </div>

        {/* Stats cards and activity rail */}
        <div className="mt-4 grid gap-3 xl:grid-cols-[1fr_auto]">
           <WelcomeStatsCards />

          {/* Activity rail */}
          <div className="flex flex-col justify-center gap-3 rounded-xl border bg-background/60 p-4 backdrop-blur-sm xl:w-64">
            {activities.map((activity, index) => {
              const Icon = activity.icon

              return (
                <div key={activity.label}>
                  {index > 0 && (
                    <div className="mb-3 h-px bg-border" />
                  )}

                  <div className="flex items-center gap-2.5">
                    <div
                      className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${activity.iconClass}`}
                    >
                      <Icon className="size-4.5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted-foreground">
                        {activity.label}
                      </p>
                    </div>

                    <p className="text-sm font-semibold tabular-nums">
                      {activity.value}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Store status footer */}
        <div className="mt-4 flex flex-col gap-2 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <CheckCircle className="size-4 shrink-0 text-emerald-600" />
            <span>Your storefront is running smoothly.</span>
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
