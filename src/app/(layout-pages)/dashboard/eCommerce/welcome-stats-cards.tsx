
"use client"

import { ArrowUpRight } from "@boxicons/react"
import { Area, AreaChart } from "recharts"

import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart"

type Stat = {
    label: string
    value: string
    trend: string
    positive: boolean | null
    comparison: string
    chartColor: string
    chartData: { value: number }[]
}

const stats: Stat[] = [
    {
        label: "Today's sales",
        value: "$12,840",
        trend: "+18.6%",
        positive: true,
        comparison: "vs. last month",
        chartColor: "var(--chart-2)",
        chartData: [
            { value: 22 }, { value: 18 }, { value: 29 }, { value: 25 },
            { value: 36 }, { value: 31 }, { value: 42 }, { value: 38 },
            { value: 49 }, { value: 57 }, { value: 52 }
        ],
    },
    {
        label: "New orders",
        value: "248",
        trend: "+12.4%",
        positive: true,
        comparison: "vs. last month",
        chartColor: "var(--chart-1)",
        chartData: [
            { value: 35 }, { value: 29 }, { value: 38 }, { value: 32 },
            { value: 45 }, { value: 40 }, { value: 51 }, { value: 43 },
            { value: 48 }, { value: 59 }, { value: 53 }
        ],
    },
    {
        label: "Store visitors",
        value: "3,642",
        trend: "Live",
        positive: null,
        comparison: "visitors online now",
        chartColor: "var(--chart-3)",
        chartData: [
            { value: 48 }, { value: 57 }, { value: 51 }, { value: 64 },
            { value: 59 }, { value: 72 }, { value: 65 }, { value: 78 },
            { value: 71 }, { value: 85 }, { value: 79 }
        ],
    },
]

function MiniAreaChart({
    data,
    color,
    id,
}: {
    data: { value: number }[]
    color: string
    id: string
}) {
    const chartConfig = {
        value: {
            label: "Value",
            color,
        },
    } satisfies ChartConfig

    const patternId = `pattern-${id}`
    const maskId = `mask-${id}`
    const gradientId = `fade-${id}`

    return (
        <ChartContainer config={chartConfig} className="aspect-auto h-16 w-full">
            <AreaChart
                accessibilityLayer
                data={data}
                margin={{ left: 0, right: 0, top: 4, bottom: 0 }}
            >
                <defs>
                    {/* Diagonal stripe pattern */}
                    <pattern
                        id={patternId}
                        width="5"
                        height="5"
                        patternUnits="userSpaceOnUse"
                        patternTransform="rotate(-45)"
                    >
                        {/* light tint background */}
                        <rect width="5" height="5" fill="var(--color-value)" fillOpacity={0.12} />
                        {/* stripe line */}
                        <rect width="1" height="5" fill="var(--color-value)" fillOpacity={0.55} />
                    </pattern>

                    {/* Optional: fade the stripes toward the bottom */}
                    <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="white" stopOpacity={1} />
                        <stop offset="100%" stopColor="white" stopOpacity={0.15} />
                    </linearGradient>
                    <mask id={maskId}>
                        <rect width="100%" height="100%" fill={`url(#${gradientId})`} />
                    </mask>
                </defs>

                <ChartTooltip
                    cursor={true}
                    allowEscapeViewBox={{ x: true, y: true }}
                    wrapperStyle={{ zIndex: 50 }}
                    content={
                        <ChartTooltipContent
                            hideLabel
                            hideIndicator
                            className="min-w-0 gap-0 rounded-md px-2 py-1 text-xs shadow-md"
                            formatter={(value) => (
                                <span className="font-medium tabular-nums text-foreground">
                                    {value}
                                </span>
                            )}
                        />
                    }
                />

                <Area
                    dataKey="value"
                    type="monotone"
                    fill={`url(#${patternId})`}
                    stroke="var(--color-value)"
                    strokeWidth={1.5}
                    dot={false}
                    isAnimationActive={false}
                    mask={`url(#${maskId})`}   // remove this line for solid stripes, no fade
                />
            </AreaChart>
        </ChartContainer>
    )
}

export default function WelcomeStatsCards() {
    return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
                <div
                    key={stat.label}
                    className="flex flex-col rounded-xl border bg-background/60 p-4 backdrop-blur-sm"
                >
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        {stat.label}
                    </p>

                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <p className="text-xl font-semibold tracking-tight tabular-nums">
                            {stat.value}
                        </p>

                        {stat.positive ? (
                            <span className="inline-flex items-center gap-0.5 text-xs font-medium text-emerald-600">
                                <ArrowUpRight className="size-4.5" />
                                {stat.trend}
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                                <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
                                {stat.trend}
                            </span>
                        )}
                    </div>

                    <div className="mt-auto pt-0">
                        <MiniAreaChart
                            data={stat.chartData}
                            color={stat.chartColor}
                            id={stat.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                        />

                        <p className="mt-2 text-xs text-muted-foreground">
                            {stat.comparison}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    )
}
