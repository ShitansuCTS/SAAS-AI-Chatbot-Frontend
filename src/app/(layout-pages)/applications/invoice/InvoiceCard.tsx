"use client"

import { Download, Printer } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

const INVOICE = {
  number: "INV-001245",
  status: "Unpaid",
  issued: "Oct 25, 2025",
  due: "Nov 5, 2025",
  taxRate: 0.1,
  from: {
    name: "ReactBoard Technologies",
    lines: ["123 Innovation Street", "San Francisco, CA 94107"],
    email: "support@reactboard.com",
    phone: "+1 555 234 5678",
  },
  to: {
    name: "John Doe",
    company: "Pixel Studio Ltd.",
    lines: ["22 Green Valley Road", "Austin, TX 73301"],
    email: "john@pixelstudio.com",
    phone: "+1 555 789 1234",
  },
  items: [
    { description: "ReactBoard Admin Template", qty: 1, price: 49 },
    { description: "Custom UI Kit Development", qty: 2, price: 120 },
    { description: "React Integration Support", qty: 1, price: 80 },
  ],
}

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

/* -------------------------------------------------------------------------- */
/*  Pieces                                                                    */
/* -------------------------------------------------------------------------- */

function Party({
  label,
  name,
  company,
  lines,
  email,
  phone,
}: {
  label: string
  name: string
  company?: string
  lines: string[]
  email: string
  phone: string
}) {
  return (
    <div className="space-y-1 text-sm">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="font-semibold">{name}</p>
      {company && <p>{company}</p>}
      {lines.map((line) => (
        <p key={line} className="text-muted-foreground">
          {line}
        </p>
      ))}
      <p className="pt-1">
        <a
          href={`mailto:${email}`}
          className="underline-offset-4 hover:underline"
        >
          {email}
        </a>
      </p>
      <p className="text-muted-foreground">{phone}</p>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Invoice                                                                   */
/* -------------------------------------------------------------------------- */

export default function InvoiceCard() {
  const subtotal = INVOICE.items.reduce((sum, i) => sum + i.qty * i.price, 0)
  const tax = subtotal * INVOICE.taxRate
  const total = subtotal + tax

  return (
    <Card className="mx-auto w-full print:border-0 print:shadow-none">
      <CardContent className="space-y-8 p-6 sm:p-8">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Swap for your real logo (next/image) */}
            <span className="flex size-11 items-center justify-center rounded-lg bg-primary text-lg font-semibold text-primary-foreground">
              R
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-semibold tracking-tight">
                  Invoice {INVOICE.number}
                </h1>
                <Badge variant="secondary">{INVOICE.status}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {INVOICE.from.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 print:hidden">
            <Button variant="outline" size="sm">
              <Download className="size-4" />
              Download PDF
            </Button>
            <Button size="sm" onClick={() => window.print()}>
              <Printer className="size-4" />
              Print
            </Button>
          </div>
        </div>

        {/* Key figures */}
        <dl className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-3">
          {[
            ["Issued", INVOICE.issued],
            ["Due", INVOICE.due],
            ["Amount due", money.format(total)],
          ].map(([term, value]) => (
            <div key={term} className="bg-card px-4 py-3">
              <dt className="text-xs text-muted-foreground">{term}</dt>
              <dd className="mt-0.5 text-sm font-semibold tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Parties */}
        <div className="grid gap-6 sm:grid-cols-2">
          <Party label="From" {...INVOICE.from} />
          <Party label="Billed to" {...INVOICE.to} />
        </div>

        {/* Line items */}
        <div className="overflow-hidden rounded-lg border">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-4">Description</TableHead>
                <TableHead className="text-center">Qty</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="pr-4 text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {INVOICE.items.map((item) => (
                <TableRow key={item.description}>
                  <TableCell className="pl-4 font-medium">
                    {item.description}
                  </TableCell>
                  <TableCell className="text-center tabular-nums">
                    {item.qty}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-muted-foreground">
                    {money.format(item.price)}
                  </TableCell>
                  <TableCell className="pr-4 text-right font-medium tabular-nums">
                    {money.format(item.qty * item.price)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Totals */}
        <dl className="ml-auto w-full max-w-xs space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd className="tabular-nums">{money.format(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">
              Tax ({INVOICE.taxRate * 100}%)
            </dt>
            <dd className="tabular-nums">{money.format(tax)}</dd>
          </div>
          <Separator />
          <div className="flex justify-between text-base font-semibold">
            <dt>Total</dt>
            <dd className="tabular-nums">{money.format(total)}</dd>
          </div>
        </dl>

        <p className="border-t pt-4 text-xs text-muted-foreground">
          Payment is due by {INVOICE.due}. Questions about this invoice? Contact{" "}
          {INVOICE.from.email}.
        </p>
      </CardContent>
    </Card>
  )
}