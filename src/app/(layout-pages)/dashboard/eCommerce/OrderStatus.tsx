"use client"

import React from "react"
import {
  BarChart3,
  CircleCheckBig,
  Download,
  EllipsisVertical,
  FileSpreadsheet,
  OctagonX,
  RefreshCw,
  ShieldHalf,
  ShoppingCart,
  CalendarDays
} from "lucide-react"
import { Cell, Label, Pie, PieChart } from "recharts"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const chartData = [
  { status: "completed", orders: 275, fill: "var(--chart-1)" },
  { status: "processing", orders: 200, fill: "var(--chart-2)" },
  { status: "pending", orders: 287, fill: "var(--chart-3)" },
  { status: "cancelled", orders: 173, fill: "var(--chart-4)" },
  { status: "refunded", orders: 190, fill: "var(--chart-5)" },
]

const chartConfig = {
  orders: { label: "Orders" },
  completed: { label: "Completed", color: "var(--chart-1)" },
  processing: { label: "Processing", color: "var(--chart-2)" },
  pending: { label: "Pending", color: "var(--chart-3)" },
  cancelled: { label: "Cancelled", color: "var(--chart-4)" },
  refunded: { label: "Refunded", color: "var(--chart-5)" },
} satisfies ChartConfig

const stats = [
  {
    title: "Completed Orders",
    sub: "Last 7 days",
    value: "+128",
    icon: CircleCheckBig,
    iconCls: "bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400",
    valueCls: "text-green-600",
  },
  {
    title: "Processing Orders",
    sub: "Currently active",
    value: "46",
    icon: ShieldHalf,
    iconCls: "bg-yellow-100 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400",
    valueCls: "text-yellow-600",
  },
  {
    title: "Cancelled / Refunded",
    sub: "Last 7 days",
    value: "-12",
    icon: OctagonX,
    iconCls: "bg-red-100 text-red-500 dark:bg-red-500/20 dark:text-red-400",
    valueCls: "text-red-500",
  },
]

const itemCls = "text-xs"

const patternColors: Record<string, string> = {
  completed: "var(--chart-1)",
  processing: "var(--chart-2)",
  pending: "var(--chart-3)",
  cancelled: "var(--chart-4)",
  refunded: "var(--chart-5)",
}

export default function OrderStatus() {
  const totalOrders = React.useMemo(
    () => chartData.reduce((acc, curr) => acc + curr.orders, 0),
    []
  )

  return (
    <Card className="w-full">
      <CardContent className="flex h-full flex-col p-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-base">Order Status</CardTitle>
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

            <DropdownMenuContent align="end" className="w-48 rounded-xl p-2">
              <DropdownMenuItem className={itemCls}>
                <BarChart3 />
                View order report
              </DropdownMenuItem>

              <DropdownMenuItem className={itemCls}>
                <ShoppingCart />
                View all orders
              </DropdownMenuItem>

              <DropdownMenuItem className={itemCls}>
                <Download />
                Download report
              </DropdownMenuItem>

              <DropdownMenuItem className={itemCls}>
                <FileSpreadsheet />
                Export as CSV
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem className={itemCls}>
                <CalendarDays />
                Change date range
              </DropdownMenuItem>

              <DropdownMenuItem className={itemCls}>
                <RefreshCw />
                Refresh data
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Donut: takes the remaining height so the card matches its neighbour */}
        <div className="flex flex-1 items-center justify-center py-3">
          <ChartContainer
            config={chartConfig}
            className="aspect-square h-full max-h-[210px] min-h-[170px]"
          >
            <PieChart>
              <defs>
                {chartData.map((d) => (
                  <pattern
                    key={d.status}
                    id={`pattern-${d.status}`}
                    width="6"
                    height="6"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(-45)"
                  >
                    {/* light tint background */}
                    <rect width="6" height="6" fill={patternColors[d.status]} fillOpacity={0.7} />
                    {/* stripe line */}
                    <rect width="2" height="6" fill={patternColors[d.status]} />
                  </pattern>
                ))}
              </defs>

              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />

              <Pie
                data={chartData}
                dataKey="orders"
                nameKey="status"
                innerRadius="74%"
                outerRadius="100%"
                strokeWidth={4}
              >
                {chartData.map((d) => (
                  <Cell
                    key={d.status}
                    fill={`url(#pattern-${d.status})`}
                    stroke="var(--card)"
                  />
                ))}

                <Label
                  content={({ viewBox }) => {
                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                      return (
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          <tspan
                            x={viewBox.cx}
                            y={viewBox.cy}
                            className="fill-foreground text-2xl font-bold"
                          >
                            {totalOrders.toLocaleString()}
                          </tspan>
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy || 0) + 20}
                            className="fill-muted-foreground text-xs"
                          >
                            Orders
                          </tspan>
                        </text>
                      )
                    }
                  }}
                />
              </Pie>
            </PieChart>
          </ChartContainer>
        </div>

        {/* Stats */}
        <div className="space-y-3 border-t pt-4">
          {stats.map((s) => (
            <div key={s.title} className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div
                  className={`flex size-8 items-center justify-center rounded-lg ${s.iconCls}`}
                >
                  <s.icon className="size-4" />
                </div>
                <div>
                  <p className="text-[13px] font-medium leading-tight">
                    {s.title}
                  </p>
                  <p className="text-[11px] text-muted-foreground">{s.sub}</p>
                </div>
              </div>
              <span className={`text-[13px] font-medium tabular-nums ${s.valueCls}`}>
                {s.value}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}