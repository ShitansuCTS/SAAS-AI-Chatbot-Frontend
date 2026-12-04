"use client"

import * as React from "react"
import { ArrowUpDown, Search } from "lucide-react"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export const trafficTableData = [
  {
    month: "January",
    source: "Google",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg",
    desktop: 186,
    mobile: 80,
    sessions: 4200,
    bounce: "42%",
    growth: -4.2,
  },
  {
    month: "February",
    source: "Facebook",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg",
    desktop: 305,
    mobile: 200,
    sessions: 6850,
    bounce: "38%",
    growth: 7.1,
  },
  {
    month: "March",
    source: "Twitter",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/twitter/twitter-original.svg",
    desktop: 237,
    mobile: 120,
    sessions: 5120,
    bounce: "46%",
    growth: -2.4,
  },
  {
    month: "April",
    source: "Direct",
    icon: "https://img.icons8.com/ios-filled/50/000000/link.png",
    desktop: 273,
    mobile: 190,
    sessions: 5980,
    bounce: "40%",
    growth: 3.9,
  },
  {
    month: "May",
    source: "TikTok",
    icon: "https://img.icons8.com/ios-filled/50/000000/tiktok.png",
    desktop: 309,
    mobile: 230,
    sessions: 7340,
    bounce: "35%",
    growth: 5.6,
  },
  {
    month: "June",
    source: "LinkedIn",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg",
    desktop: 334,
    mobile: 240,
    sessions: 7680,
    bounce: "33%",
    growth: 6.1,
  },
  {
    month: "July",
    source: "Angular",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angularjs/angularjs-original.svg",
    desktop: 368,
    mobile: 260,
    sessions: 8240,
    bounce: "36%",
    growth: 4.8,
  },
  {
    month: "August",
    source: "Reddit",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redhat/redhat-original.svg",
    desktop: 402,
    mobile: 295,
    sessions: 9120,
    bounce: "38%",
    growth: 7.4,
  },
  {
    month: "September",
    source: "Twitter",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg",
    desktop: 386,
    mobile: 310,
    sessions: 8890,
    bounce: "41%",
    growth: -1.9,
  },

]

type TrafficRow = (typeof trafficTableData)[number]

const columns: ColumnDef<TrafficRow>[] = [
  {
    accessorKey: "month",
    header: "Month",
    cell: ({ row }) => <span className="font-medium">{row.original.month}</span>,
    enableSorting: false,
  },
  {
    accessorKey: "source",
    header: "Source",
    enableSorting: false,
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <img
          src={row.original.icon}
          alt={row.original.source}
          className="h-9 w-9 rounded-xl border p-1 object-contain bg-muted/50"
        />
        <span className="font-medium">{row.original.source}</span>
      </div>
    ),
  },
  {
    accessorKey: "desktop",
    header: ({ column }) => (
      <Button variant="ghost" size="sm" className="-mr-3" onClick={column.getToggleSortingHandler()}>
        Desktop <ArrowUpDown className="ml-1 size-3.5" />
      </Button>
    ),
  },
  {
    accessorKey: "mobile",
    header: ({ column }) => (
      <Button variant="ghost" size="sm" className="-mr-3" onClick={column.getToggleSortingHandler()}>
        Mobile <ArrowUpDown className="ml-1 size-3.5" />
      </Button>
    ),
  },
  {
    id: "total",
    accessorFn: (row) => row.desktop + row.mobile,
    header: ({ column }) => (
      <Button variant="ghost" size="sm" className="-mr-3" onClick={column.getToggleSortingHandler()}>
        Total <ArrowUpDown className="ml-1 size-3.5" />
      </Button>
    ),
    cell: ({ getValue }) => <span className="font-semibold">{getValue<number>()}</span>,
  },
  {
    accessorKey: "sessions",
    header: ({ column }) => (
      <Button variant="ghost" size="sm" className="-mr-3" onClick={column.getToggleSortingHandler()}>
        Sessions <ArrowUpDown className="ml-1 size-3.5" />
      </Button>
    ),
  },
  {
    accessorKey: "bounce",
    header: "Bounce",
    enableSorting: false,
  },
  {
    accessorKey: "growth",
    header: ({ column }) => (
      <Button variant="ghost" size="sm" className="-mr-3" onClick={column.getToggleSortingHandler()}>
        Growth <ArrowUpDown className="ml-1 size-3.5" />
      </Button>
    ),
    cell: ({ getValue }) => {
      const growth = getValue<number>()
      const isPositive = growth >= 0

      return (
        <Badge
          className={
            isPositive
              ? "pointer-events-none bg-green-100 text-green-700 border border-green-200 rounded-full px-3 text-xs font-medium shadow-none dark:bg-transparent dark:border-green-500/20 dark:text-green-400"
              : "pointer-events-none bg-red-100 text-red-700 border border-red-200 rounded-full px-3 text-xs font-medium shadow-none dark:bg-transparent dark:border-red-500/20 dark:text-red-400"
          }
        >
          {isPositive ? "+" : ""}
          {growth}%
        </Badge>
      )
    },
  },
]

const rightAligned = new Set(["desktop", "mobile", "total", "sessions", "bounce", "growth"])

export default function TrafficTable() {
  const [sorting, setSorting] = React.useState<SortingState>([])

  const table = useReactTable({
    data: trafficTableData,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 5 } },
  })

  return (
    <Card className="w-full">
      <CardHeader className="flex md:flex-row md:items-center md:justify-between gap-4 border-b pb-4">
        <div>
          <CardTitle className="text-lg">Traffic Details</CardTitle>
          <CardDescription>January - June 2025</CardDescription>
        </div>

        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search month..."
            value={(table.getColumn("month")?.getFilterValue() as string) ?? ""}
            onChange={(e) => table.getColumn("month")?.setFilterValue(e.target.value)}
            className="pl-9"
          />
        </div>
      </CardHeader>

      <CardContent className="overflow-auto">
        <Table>
          <TableHeader className="sticky top-0 bg-background z-10">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className={rightAligned.has(header.column.id) ? "text-right" : undefined}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} className="hover:bg-muted/50 transition">
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={rightAligned.has(cell.column.id) ? "text-right" : undefined}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-sm text-muted-foreground">
            Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount() || 1}
          </span>

          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={!table.getCanPreviousPage()}
              onClick={() => table.previousPage()}
            >
              Previous
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={!table.getCanNextPage()}
              onClick={() => table.nextPage()}
            >
              Next
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}