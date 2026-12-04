"use client"

import { useMemo, useState } from "react"
import {
  ColumnDef,
  ColumnFiltersState,
  RowSelectionState,
  SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import {
  ArrowUpDown,
  Eye,
  MoreVertical,
  Search,
  Star,
  Trash2,
  Pencil
} from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Order, orders, orderStatuses } from "./recent-orders-data"

const statusStyles: Record<string, string> = {
  Completed:
    "bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400 border-green-500/30",
  Pending:
    "bg-yellow-100 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400 border-yellow-500/30",
  Canceled:
    "bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400 border-red-500/30",
}

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

export default function RecentOrdersTable() {
  const [data, setData] = useState<Order[]>(orders)
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState("")
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const [orderToDelete, setOrderToDelete] = useState<Order | null>(null)

  const columns = useMemo<ColumnDef<Order>[]>(
    () => [
      {
        id: "select",
        enableSorting: false,
        header: ({ table }) => (
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
            aria-label="Select all"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(v) => row.toggleSelected(!!v)}
            aria-label="Select row"
          />
        ),
      },
      {
        accessorKey: "name",
        header: "Item",
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border p-1 bg-muted/60">
              <img
                src={row.original.image}
                alt={row.original.name}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="font-medium">{row.original.name}</p>
              <p className="text-xs text-muted-foreground">
                Order #{row.original.id.toString().padStart(4, "0")}
              </p>
            </div>
          </div>
        ),
      },
      { accessorKey: "category", header: "Category" },
      {
        accessorKey: "amount",
        header: ({ column }) => <SortHeader column={column} label="Amount" />,
        cell: ({ row }) => currency.format(row.original.amount),
      },
      { accessorKey: "vendor", header: "Vendor" },
      {
        accessorKey: "date",
        header: ({ column }) => <SortHeader column={column} label="Date" />,
      },
      {
        accessorKey: "rating",
        header: ({ column }) => <SortHeader column={column} label="Rating" />,
        cell: ({ row }) => (
          <span className="inline-flex items-center gap-1">
            <Star className="size-4 fill-yellow-400 text-yellow-400" />
            {row.original.rating.toFixed(1)}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        filterFn: "equalsString",
        cell: ({ row }) => (
          <Badge variant="outline" className={statusStyles[row.original.status]}>
            {row.original.status}
          </Badge>
        ),
      },
      {
        id: "actions",
        enableSorting: false,
        header: () => <div className="text-right">Action</div>,
        cell: ({ row }) => (
          <div className="text-right">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40 p-2 rounded-lg">
                <DropdownMenuItem className="py-1"><Eye /> View</DropdownMenuItem>
                <DropdownMenuItem className="py-1"><Pencil /> Edit</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="text-red-600 focus:text-red-600 py-1"
                  onClick={() => setOrderToDelete(row.original)}
                >
                  <Trash2 className="text-red-600" /> Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ),
      },
    ],
    []
  )

  const table = useReactTable({
    data,
    columns,
    state: { sorting, columnFilters, globalFilter, rowSelection },
    getRowId: (row) => String(row.id),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 5 } },
  })

  const selectedCount = table.getSelectedRowModel().rows.length
  const statusFilter =
    (table.getColumn("status")?.getFilterValue() as string) ?? "all"

  const deleteSelected = () => {
    const ids = new Set(table.getSelectedRowModel().rows.map((r) => r.original.id))
    setData((prev) => prev.filter((o) => !ids.has(o.id)))
    table.resetRowSelection()
  }

  const confirmDelete = () => {
  if (!orderToDelete) return
  setData((prev) => prev.filter((o) => o.id !== orderToDelete.id))
  setRowSelection((prev) => {
    const next = { ...prev }
    delete next[String(orderToDelete.id)]
    return next
  })
  setOrderToDelete(null)
}

  return (
    <Card className="w-full">
      <CardHeader className="pb-0">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <CardTitle className="mb-0 text-lg">Recent Orders</CardTitle>
            <CardDescription>Latest product purchases</CardDescription>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search orders..."
                className="h-8 pl-9"
                value={globalFilter}
                onChange={(e) => setGlobalFilter(e.target.value)}
              />
            </div>

            {/* Toolbar: status filter + bulk delete */}
            <div>
              <Select
                value={statusFilter}
                onValueChange={(v) =>
                  table.getColumn("status")?.setFilterValue(v === "all" ? undefined : v)
                }
              >
                <SelectTrigger className="h-8 w-48">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  {orderStatuses.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {selectedCount > 0 && (
                <div className="flex items-center gap-3">
                  <p className="text-sm text-muted-foreground">{selectedCount} selected</p>
                  <Button size="sm" variant="destructive" onClick={deleteSelected}>
                    <Trash2 /> Delete
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardHeader>
        {/* Table */}
        <div className="relative w-full overflow-x-auto mt-4">
          <Table className="w-full [&_th:first-child]:pl-6 [&_td:first-child]:pl-6 [&_th:last-child]:pr-6 [&_td:last-child]:pr-6">
            <TableHeader>
              {table.getHeaderGroups().map((hg) => (
                <TableRow key={hg.id}>
                  {hg.headers.map((header) => (
                    <TableHead key={header.id}>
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
                  <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-24 text-center">
                    No orders found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
       <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
  <p className="text-sm text-muted-foreground">
    Page {table.getState().pagination.pageIndex + 1} of{" "}
    {Math.max(table.getPageCount(), 1)} · {table.getFilteredRowModel().rows.length} orders
  </p>

  <div className="flex gap-1">
    <Button
      size="sm"
      variant="outline"
      disabled={!table.getCanPreviousPage()}
      onClick={() => table.previousPage()}
    >
      Previous
    </Button>

    {Array.from({ length: table.getPageCount() }, (_, i) => (
      <Button
        key={i}
        size="sm"
        variant={table.getState().pagination.pageIndex === i ? "default" : "outline"}
        className="w-8 px-0"
        onClick={() => table.setPageIndex(i)}
      >
        {i + 1}
      </Button>
    ))}

    <Button
      size="sm"
      variant="outline"
      disabled={!table.getCanNextPage()}
      onClick={() => table.nextPage()}
    >
      Next
    </Button>
  </div>
</CardFooter>
<AlertDialog
  open={!!orderToDelete}
  onOpenChange={(open) => !open && setOrderToDelete(null)}
>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete order?</AlertDialogTitle>
      <AlertDialogDescription>
        This removes{" "}
        <span className="font-medium text-foreground">{orderToDelete?.name}</span>{" "}
        from your orders. This action can't be undone.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction
        onClick={confirmDelete}
        className="bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-500/20 dark:text-red-400"
      >
        Delete
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
    </Card>
  )
}

function SortHeader({
  column,
  label,
}: {
  column: { toggleSorting: (desc?: boolean) => void; getIsSorted: () => false | "asc" | "desc" }
  label: string
}) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="-ml-3 h-8"
      onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
    >
      {label}
      <ArrowUpDown className="ml-1 size-3.5" />
    </Button>
  )
}