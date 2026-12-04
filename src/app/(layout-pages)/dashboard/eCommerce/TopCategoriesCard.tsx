import { TrendingDown, TrendingUp } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

type Category = {
  name: string
  revenue: string
  units: number
  change: string
  trend: "up" | "down"
  image: string
}

const categories: Category[] = [
  { name: "Outerwear", revenue: "$3.8K", units: 17, change: "55.8%", trend: "up", image: "/products/15.png" },
  { name: "Bags", revenue: "$3.7K", units: 20, change: "66.7%", trend: "up", image: "/products/02.png" },
  { name: "Footwear", revenue: "$3.2K", units: 19, change: "70.7%", trend: "up", image: "/products/13.png" },
  { name: "Denim", revenue: "$2.4K", units: 15, change: "17.2%", trend: "down", image: "/products/12.png" },
  { name: "Apparel", revenue: "$1.7K", units: 23, change: "141.1%", trend: "up", image: "/products/11.png" },
  { name: "Activewear", revenue: "$1.6K", units: 17, change: "14.1%", trend: "up", image: "/products/10.png" },
  { name: "Accessories", revenue: "$432", units: 12, change: "27.3%", trend: "down", image: "/products/09.png" },
  { name: "Electronics", revenue: "$1,842", units: 48, change: "18.6%", trend: "up", image: "/products/01.png" },
  { name: "Fashion", revenue: "$1,256", units: 35, change: "12.4%", trend: "up", image: "/products/05.png" },
  { name: "Home Appliances", revenue: "$968", units: 21, change: "8.2%", trend: "down", image: "/products/04.png" },
]

export default function TopCategoriesCard() {
  return (
    <Card className="flex w-full flex-col gap-0 overflow-hidden py-0">
      {/* Header */}
      <CardContent className="flex shrink-0 items-start justify-between p-6 pb-4">
        <div>
          <CardTitle className="text-base">Top categories</CardTitle>
          <CardDescription className="text-xs">By revenue</CardDescription>
        </div>

        <Button variant="outline" size="sm">
          View all
        </Button>
      </CardContent>

      {/* Scrollable list: fills the remaining card height */}
         <ScrollArea className="h-[380px]">
          <div className="divide-y">
            {categories.map((c) => {
              const isUp = c.trend === "up"

              return (
                <div
                  key={c.name}
                  className="flex items-center justify-between gap-3 px-6 py-2 transition-colors hover:bg-muted/40"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={c.image}
                      alt={c.name}
                      className="size-10 shrink-0 rounded-lg border bg-muted/70 object-cover p-0.5"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-medium leading-tight">
                        {c.name}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <span className="tabular-nums">{c.revenue}</span>
                        <span className="size-1 rounded-full bg-muted-foreground/40" />
                        <span className="tabular-nums">{c.units} units</span>
                      </p>
                    </div>
                  </div>

                  <span
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium tabular-nums",
                      isUp
                        ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                        : "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-400"
                    )}
                  >
                    {isUp ? (
                      <TrendingUp className="size-3.5" />
                    ) : (
                      <TrendingDown className="size-3.5" />
                    )}
                    {c.change}
                  </span>
                </div>
              )
            })}
          </div>
        </ScrollArea>
    </Card>
  )
}