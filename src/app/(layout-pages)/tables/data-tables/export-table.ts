export type ExportColumn<T> = {
  header: string
  value: (row: T) => string | number
}

export type ExportType = "csv" | "excel" | "pdf"

function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export async function exportRows<T>(
  type: ExportType,
  rows: T[],
  columns: ExportColumn<T>[],
  fileName = "export"
) {
  const head = columns.map((c) => c.header)
  const body = rows.map((r) => columns.map((c) => c.value(r)))

  if (type === "csv") {
    const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`
    const csv = [head, ...body].map((r) => r.map(esc).join(",")).join("\n")
    // BOM so Excel reads UTF-8 names correctly
    download(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }), `${fileName}.csv`)
  }

  if (type === "excel") {
    const XLSX = await import("xlsx")
    const ws = XLSX.utils.aoa_to_sheet([head, ...body])
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1")
    XLSX.writeFile(wb, `${fileName}.xlsx`)
  }

  if (type === "pdf") {
    const { default: jsPDF } = await import("jspdf")
    const { default: autoTable } = await import("jspdf-autotable")
    const doc = new jsPDF()
    autoTable(doc, {
      head: [head],
      body,
      styles: { fontSize: 9 },
      headStyles: { fillColor: [30, 41, 59] },
    })
    doc.save(`${fileName}.pdf`)
  }
}