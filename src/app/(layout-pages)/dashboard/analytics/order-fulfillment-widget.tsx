"use client"

import { ArrowUpRight, PackageCheck, RefreshCw } from "lucide-react"
import { Line, LineChart, XAxis, YAxis } from "recharts"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"
import { Progress } from "@/components/ui/progress"

// static data
const stats = [
    ["Picking", "99.1%"],
    ["Packing", "97.6%"],
    ["Dispatch", "93.7%"],
]
const trend = [94.2, 94.9, 94.5, 95.6, 95.3, 96.1, 96.8]
const min = Math.min(...trend)
const max = Math.max(...trend)
const pad = (max - min) * 0.25
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const data = trend.map((v, i) => ({ day: days[i], v }))

// dotted pattern (color comes from --pc, so it follows light/dark)
const pattern =
    "repeating-radial-gradient(circle at 100% 0%, transparent 0 14px, var(--pc) 14px 15px)"
const fade = "radial-gradient(circle 240px at 100% 0%, black, transparent)"

const iconBg = "bg-linear-to-br from-emerald-400 to-emerald-600"

export default function OrderFulfillmentWidget() {
    return (
        <Card
            className={[
                "relative overflow-hidden w-full",
                // theme variables: light first, dark after
                "[--pc:rgba(0,0,0,0.12)] [--line:#059669]",
                "dark:[--pc:rgba(255,255,255,0.14)] dark:[--line:#34d399]",
            ].join(" ")}
        >
            {/* dotted pattern only */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{ backgroundImage: pattern, maskImage: fade, WebkitMaskImage: fade }}
            />

            {/* icon + delta */}
            <CardHeader className="relative flex flex-row items-start justify-between space-y-0 px-6 pt-6 pb-0">
                <div className="flex size-10 items-center justify-center rounded-lg border border-border p-0.5 shadow">
                    <div className={`flex size-full items-center justify-center rounded-md text-white ${iconBg}`}>
                        <PackageCheck className="size-5" />
                    </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/10 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400">
                    <ArrowUpRight className="size-3.5" />
                    +1.4pt
                </span>
            </CardHeader>

            <CardContent className="relative space-y-4 p-6 pt-4">
                {/* label + value */}
                <div>
                    <p className="text-sm text-muted-foreground">Order Fulfillment Rate</p>
                    <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">96.8%</p>
                </div>

                {/* progress + target */}
                <div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex-1">0%</span>
                        <span className="whitespace-nowrap font-semibold text-foreground">
                            Target 95%
                        </span>
                        <span>100%</span>
                    </div>
                    <div className="relative mt-1">
                        <Progress
                            value={96.8}
                            className="h-1.5 bg-emerald-600/15 dark:bg-emerald-400/15 [&>div]:bg-emerald-600 dark:[&>div]:bg-emerald-400"
                        />
                        <span
                            className="absolute top-1/2 h-4 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400 ring-2 ring-background"
                            style={{ left: "95%" }}
                        />
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">
                        1.8pt above target · trending up
                    </p>
                </div>

                {/* sub stats */}
                <div className="grid grid-cols-3 gap-3">
                    {stats.map(([label, value]) => (
                        <div
                            key={label}
                            className="rounded-lg border bg-muted/80 px-3 py-2.5 backdrop-blur-sm"
                            >
                            <p className="truncate text-xs text-muted-foreground">{label}</p>
                            <p className="mt-0.5 text-lg font-semibold tabular-nums">{value}</p>
                        </div>
                    ))}
                </div>

                {/* trend line */}
                <div className="border-t pt-3">
                    <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">7-day fulfillment trend</span>
                        <span className="font-semibold">+2.6pt</span>
                    </div>
                    <ChartContainer
                        config={{ v: { label: "Fulfillment", color: "var(--line)" } }}
                        className="mt-2 aspect-auto h-14 w-full"
                    >
                        <LineChart data={data} margin={{ top: 6, right: 4, left: 4, bottom: 6 }}>
                            <XAxis hide dataKey="day" />
                            <YAxis hide domain={[min - pad, max + pad]} />
                            <ChartTooltip
                                cursor={{ stroke: "var(--line)", opacity: 0.4 }}
                                content={<ChartTooltipContent indicator="line" />}
                            />
                            <Line
                                dataKey="v"
                                type="linear"
                                stroke="var(--line)"
                                strokeWidth={2}
                                dot={true}
                                activeDot={{ r: 4, fill: "var(--line)", stroke: "none" }}
                            />
                        </LineChart>
                    </ChartContainer>
                </div>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0">
                    <RefreshCw className="size-3" />
                    Updated 2 minutes ago · 30-day rolling window
                </p>
            </CardContent>
        </Card>
    )
}