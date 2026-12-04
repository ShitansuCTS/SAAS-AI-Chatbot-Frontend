"use client"

import type { LucideIcon } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  EllipsisVertical,
  Facebook,
  Youtube,
  Linkedin,
  Twitter,
  Dribbble,
} from "lucide-react"

type Platform = {
  name: string
  visits: number
  bar: string
  iconBg: string
  icon: LucideIcon
}

// Sorted by visits, highest first
const socialTraffic: Platform[] = [
  {
    name: "Facebook",
    visits: 46,
    bar: "bg-blue-500",
    iconBg: "bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400",
    icon: Facebook,
  },
  {
    name: "Twitter",
    visits: 34,
    bar: "bg-violet-500",
    iconBg: "bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400",
    icon: Twitter,
  },
  {
    name: "LinkedIn",
    visits: 29,
    bar: "bg-emerald-500",
    iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
    icon: Linkedin,
  },
  {
    name: "Dribbble",
    visits: 28,
    bar: "bg-amber-500",
    iconBg: "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
    icon: Dribbble,
  },
  {
    name: "YouTube",
    visits: 12,
    bar: "bg-rose-500",
    iconBg: "bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400",
    icon: Youtube,
  },
]

const total = socialTraffic.reduce((sum, p) => sum + p.visits, 0)

export default function SocialTrafficCard() {
  return (
    <Card className="w-full">
      {/* Header */}
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="space-y-1">
          <CardTitle className="text-lg font-medium">Social Traffic</CardTitle>
          <CardDescription>Visits by platform</CardDescription>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="-mr-2 -mt-1 rounded-full [&_svg]:size-5"
              aria-label="Social traffic options"
            >
              <EllipsisVertical />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>View Report</DropdownMenuItem>
            <DropdownMenuItem>Export Data</DropdownMenuItem>
            <DropdownMenuItem>Refresh</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Total */}
        <div className="flex items-baseline gap-2">
          <h2 className="text-3xl font-semibold tracking-tight tabular-nums">
            {total.toLocaleString()}
          </h2>
          <span className="text-sm text-muted-foreground">Total visits</span>
        </div>

        {/* Segmented bar */}
        <div className="flex h-2.5 gap-1">
          {socialTraffic.map(({ name, visits, bar }) => (
            <div
              key={name}
              className={`${bar} rounded-full`}
              style={{ width: `${(visits / total) * 100}%` }}
            />
          ))}
        </div>

        {/* List */}
        <div className="divide-y">
          {socialTraffic.map(({ name, visits, iconBg, icon: Icon }) => (
            <div key={name} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <div
                className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${iconBg}`}
              >
                <Icon className="size-4" />
              </div>

              <p className="min-w-0 flex-1 truncate text-sm font-medium">{name}</p>

              <span className="w-20 text-right text-sm tabular-nums text-muted-foreground">
                {visits} Visits
              </span>

              <span className="w-12 text-right text-sm font-semibold tabular-nums">
                {Math.round((visits / total) * 100)}%
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}