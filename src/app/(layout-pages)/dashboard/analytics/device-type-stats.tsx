"use client"

import * as React from "react"
import { TrendingUp, Smartphone, Tablet, Monitor, TrendingDown } from "lucide-react"
import { Label, Pie, PieChart, Cell } from "recharts"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    ChartContainer,
    ChartTooltip,
    type ChartConfig,
} from "@/components/ui/chart"

export const description = "A donut chart with patterns"

const chartData = [
    { device: "Desktop", visitors: 485, color: "#3b82f6" },
    { device: "Mobile", visitors: 375, color: "#10b981" },
    { device: "Tablet", visitors: 210, color: "#8b5cf6" },
    { device: "Smart TV", visitors: 95, color: "#f43f5e" },
    { device: "Other", visitors: 60, color: "#f59e0b" },
]

const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null

    return (
        <div className="rounded-lg border bg-background p-2 shadow-md">
            {payload.map((entry: any, index: number) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                    {/* Solid color dot, since pattern URLs can't be used as CSS backgrounds */}
                    <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ background: entry.payload.color }}
                    />
                    <span className="text-muted-foreground">{entry.name}</span>
                    <span className="ml-auto pl-4 font-medium tabular-nums">
                        {entry.value}
                    </span>
                </div>
            ))}
        </div>
    )
}

const chartConfig = {
    visitors: { label: "Visitors" },
} satisfies ChartConfig

export default function DeviceTypeStats() {
    const id = React.useId().replace(/:/g, "")

    const totalVisitors = React.useMemo(
        () => chartData.reduce((acc, curr) => acc + curr.visitors, 0),
        []
    )

    return (
        <Card className="relative isolate h-auto w-full overflow-hidden">
            {/* Light dot pattern, fades out toward the bottom */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18]
                   [background-image:radial-gradient(var(--muted-foreground)_1px,transparent_1px)]
                   [background-size:14px_14px]
                   [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
            />

            <CardHeader className="items-center pb-0">
                <CardTitle className="mb-0 text-lg">Device Type Audience</CardTitle>
                <CardDescription>January - June 2025</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer
                    config={chartConfig}
                    className="mx-auto aspect-square h-72 w-full"
                >
                    <PieChart>
                        <ChartTooltip cursor={false} content={<CustomTooltip />} />

                        <defs>
                            {chartData.map((d, i) => (
                                <pattern
                                    key={d.device}
                                    id={`${id}-pattern-${i}`}
                                    width="5"
                                    height="5"
                                    patternUnits="userSpaceOnUse"
                                    patternTransform="rotate(-45)"
                                >
                                    <rect width="5" height="5" fill={d.color} fillOpacity={0.7} />
                                    <rect width="2" height="5" fill={d.color} fillOpacity={0.5} />
                                </pattern>
                            ))}
                        </defs>

                        <Pie
                            data={chartData}
                            dataKey="visitors"
                            nameKey="device"
                            innerRadius={80}
                            outerRadius={110}
                            paddingAngle={3}
                            cornerRadius={6}
                            strokeWidth={1.5}
                        >
                            {chartData.map((entry, index) => (
                                <Cell
                                    key={entry.device}
                                    fill={`url(#${id}-pattern-${index})`}
                                    stroke={entry.color}
                                    className="outline-none"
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
                                                    className="fill-foreground text-3xl font-bold"
                                                >
                                                    {totalVisitors.toLocaleString()}
                                                </tspan>
                                                <tspan
                                                    x={viewBox.cx}
                                                    y={(viewBox.cy ?? 0) + 24}
                                                    className="fill-muted-foreground text-sm"
                                                >
                                                    Total Visitors
                                                </tspan>
                                            </text>
                                        )
                                    }
                                }}
                            />
                        </Pie>
                    </PieChart>
                </ChartContainer>

                {/* Device Stats */}
                <div className="space-y-4">

                    {/* Desktop */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
                                <Monitor className="h-4.5 w-4.5" />
                            </div>
                            <div>
                                <p className="text-sm font-medium">Desktop Visitors</p>
                                <p className="text-xs text-muted-foreground">Primary traffic source</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-1 text-emerald-600">
                            <TrendingUp className="h-4 w-4" />
                            <span className="text-sm font-semibold">+12.8%</span>
                        </div>
                    </div>

                    {/* Mobile */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
                                <Smartphone className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-sm font-medium">Mobile Visitors</p>
                                <p className="text-xs text-muted-foreground">Highest engagement rate</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-1 text-emerald-600">
                            <TrendingUp className="h-4 w-4" />
                            <span className="text-sm font-semibold">+8.4%</span>
                        </div>
                    </div>

                    {/* Tablet */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-violet-600 dark:bg-violet-500/20 dark:text-violet-400">
                                <Tablet className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-sm font-medium">Tablet Visitors</p>
                                <p className="text-xs text-muted-foreground">Moderate traffic growth</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-1 text-red-500">
                            <TrendingDown className="h-4 w-4" />
                            <span className="text-sm font-semibold">-2.1%</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}