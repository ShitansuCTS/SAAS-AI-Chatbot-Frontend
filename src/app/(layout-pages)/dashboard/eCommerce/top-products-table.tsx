"use client"

import { useState } from "react"
import { ArrowDownRight, ArrowUpRight, Search, Star } from "lucide-react"

import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

type Product = {
  id: number
  name: string
  image: string
  rating: string
  reviews: string
  category: string
  sales: string
  revenue: string
  profit: string
  growth: string
  trend: "up" | "down"
  stock: "In Stock" | "Low Stock" | "Out of Stock"
}

const products: Product[] = [
  {
  id: 1,
  name: "MacBook Pro",
  image: "/products/01.png",
  rating: "4.9",
  reviews: "1.2k",
  category: "Electronics",
  sales: "3,420",
  revenue: "$187.4K",
  profit: "$61.2K",
  growth: "28.5%",
  trend: "up",
  stock: "In Stock",
},
{
  id: 2,
  name: "iPhone 16 Pro",
  image: "/products/02.png",
  rating: "4.8",
  reviews: "890",
  category: "Electronics",
  sales: "2,910",
  revenue: "$142.9K",
  profit: "$46.3K",
  growth: "14.2%",
  trend: "up",
  stock: "In Stock",
},
{
  id: 3,
  name: "Gaming Keyboard",
  image: "/products/03.png",
  rating: "4.3",
  reviews: "410",
  category: "Accessories",
  sales: "1,860",
  revenue: "$97.1K",
  profit: "$28.4K",
  growth: "3.1%",
  trend: "down",
  stock: "Low Stock",
},
{
  id: 4,
  name: "4K Smart TV",
  image: "/products/04.png",
  rating: "4.7",
  reviews: "663",
  category: "Appliances",
  sales: "1,504",
  revenue: "$71.6K",
  profit: "$22.9K",
  growth: "9.6%",
  trend: "up",
  stock: "In Stock",
},
{
  id: 5,
  name: "AirPods Max",
  image: "/products/05.png",
  rating: "3.9",
  reviews: "298",
  category: "Fashion",
  sales: "1,120",
  revenue: "$44.8K",
  profit: "$15.1K",
  growth: "1.8%",
  trend: "down",
  stock: "Out of Stock",
},
{
  id: 6,
  name: "Classic Wristwatch",
  image: "/products/06.png",
  rating: "4.7",
  reviews: "756",
  category: "Accessories",
  sales: "985",
  revenue: "$39.4K",
  profit: "$12.8K",
  growth: "11.6%",
  trend: "up",
  stock: "In Stock",
},
]

const stockStyles: Record<Product["stock"], { badge: string; dot: string }> = {
  "In Stock": {
    badge: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  "Low Stock": {
    badge: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  "Out of Stock": {
    badge: "bg-rose-500/10 text-rose-700 dark:text-rose-400",
    dot: "bg-rose-500",
  },
}

const headCls =
  "h-10 text-[11px] font-medium uppercase tracking-wide text-muted-foreground"

export default function TopProductsTable() {
  const [search, setSearch] = useState("")

  const filteredProducts = products.filter((product) => {
    const query = search.trim().toLowerCase()

    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    )
  })

  return (
    <Card className="overflow-hidden w-full">
      {/* Header */}
      <CardHeader className="flex lg:flex-row lg:items-center justify-between gap-4 border-b px-6 pb-4">
        <CardTitle className="text-base">
          Top Performing Products
        </CardTitle>

        <div className="relative w-full lg:max-w-64">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products..."
            aria-label="Search products by name or category"
            className="pl-9"
          />
        </div>
      </CardHeader>

      {/* Table sits directly inside Card, not CardContent */}
      <div className="relative w-full overflow-x-auto">
        <Table className="w-full">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className={cn(headCls, "pl-5")}>Product</TableHead>
              <TableHead className={headCls}>Category</TableHead>
              <TableHead className={headCls}>Sales</TableHead>
              <TableHead className={headCls}>Revenue</TableHead>
              <TableHead className={headCls}>Profit</TableHead>
              <TableHead className={headCls}>Growth</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => {
                const isUp = product.trend === "up"

                return (
                  <TableRow key={product.id} className="hover:bg-muted/50">
                    <TableCell className="pl-5">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="size-10 shrink-0 rounded-lg border bg-muted/70 object-cover p-1"
                        />

                        <div>
                          <p className="text-sm font-medium leading-tight">
                            {product.name}
                          </p>

                          <p className="mt-0.5 flex items-center gap-1 text-xs text-amber-500">
                            <Star className="size-3 fill-current" />
                            {product.rating}
                            <span className="text-muted-foreground">
                              ({product.reviews})
                            </span>
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell className="text-sm text-muted-foreground">
                      {product.category}
                    </TableCell>

                    <TableCell className="text-sm tabular-nums text-muted-foreground">
                      {product.sales}
                    </TableCell>

                    <TableCell className="text-sm font-semibold tabular-nums">
                      {product.revenue}
                    </TableCell>

                    <TableCell className="text-sm tabular-nums text-muted-foreground">
                      {product.profit}
                    </TableCell>

                    <TableCell>
                      <span
                        className={cn(
                          "inline-flex items-center gap-0.5 rounded-md px-2 py-0.5 text-xs font-medium tabular-nums",
                          isUp
                            ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                            : "bg-rose-500/10 text-rose-700 dark:text-rose-400"
                        )}
                      >
                        {isUp ? (
                          <ArrowUpRight className="size-3.5" />
                        ) : (
                          <ArrowDownRight className="size-3.5" />
                        )}
                        {product.growth}
                      </span>
                    </TableCell>
                  </TableRow>
                )
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-24 text-center text-sm text-muted-foreground"
                >
                  No products found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </Card>
  )
}