"use client"

import * as React from "react"
import { type ColumnDef } from "@tanstack/react-table"
import { DataTable, SortableHeader } from "./data-table"
import { members, type Member } from "./members"
import type { ExportColumn } from "./export-table"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

export const columns: ColumnDef<Member>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => <SortableHeader column={column} title="Name" />,
    cell: ({ row }) => <span className="font-medium">{row.original.name}</span>,
  },
  {
    accessorKey: "email",
    header: ({ column }) => <SortableHeader column={column} title="Email" />,
    cell: ({ row }) => (
      <span className="text-muted-foreground">{row.original.email}</span>
    ),
  },
  {
    accessorKey: "role",
    header: ({ column }) => <SortableHeader column={column} title="Role" />,
  },
  {
    accessorKey: "status",
    header: ({ column }) => <SortableHeader column={column} title="Status" />,
    cell: ({ row }) => {
      const active = row.original.status === "Active"
      return (
        <Badge
          variant="outline"
          className={
            active
              ? "gap-1.5 rounded-full border-green-200 bg-green-100 text-green-700 dark:border-green-500/20 dark:bg-transparent dark:text-green-400"
              : "gap-1.5 rounded-full border-border bg-muted text-muted-foreground"
          }
        >
          <span
            className={`size-1.5 rounded-full ${active ? "bg-green-500" : "bg-muted-foreground/50"}`}
          />
          {row.original.status}
        </Badge>
      )
    },
  },
]

  const exportColumns: ExportColumn<Member>[] = [
  { header: "Name", value: (m) => m.name },
  { header: "Email", value: (m) => m.email },
  { header: "Role", value: (m) => m.role },
  { header: "Status", value: (m) => m.status },
]

export default function DataTablePage() {
  const [rows, setRows] = React.useState<Member[]>(members)

  const handleDelete = (deleted: Member[]) => {
    const ids = new Set(deleted.map((m) => m.id))
    setRows((prev) => prev.filter((m) => !ids.has(m.id)))
  }

  return (
    <Card className="data-table-page p-6">
      <DataTable
        columns={columns}
        data={rows}
        pageSize={10}
        searchPlaceholder="Search name, email or role..."
        getRowId={(row) => String(row.id)}
        onDelete={handleDelete}
        itemLabel="member"
        exportColumns={exportColumns}
        exportFileName="members"
      />
    </Card>
  )
}