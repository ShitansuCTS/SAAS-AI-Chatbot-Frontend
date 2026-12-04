"use client"

import { useMemo, useState } from "react"
import {
  Archive,
  Box,
  Clock,
  Cloud,
  Download,
  FileText,
  Files,
  Folder,
  HardDrive,
  ImageIcon,
  Laptop,
  MoreHorizontal,
  Music,
  Pencil,
  Search,
  Share2,
  Star,
  Trash2,
  Upload,
  Video,
  type LucideIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

type FileKind = "document" | "image" | "video" | "audio" | "archive"

type NavItem = { id: string; label: string; icon: LucideIcon; kind?: FileKind }

const LOCATIONS: NavItem[] = [
  { id: "all", label: "All files", icon: Files },
  { id: "devices", label: "My devices", icon: Laptop },
  { id: "recents", label: "Recents", icon: Clock },
  { id: "important", label: "Important", icon: Star },
  { id: "trash", label: "Deleted files", icon: Trash2 },
]

const TYPES: NavItem[] = [
  { id: "documents", label: "Documents", icon: FileText, kind: "document" },
  { id: "images", label: "Images", icon: ImageIcon, kind: "image" },
  { id: "videos", label: "Videos", icon: Video, kind: "video" },
  { id: "audio", label: "Audio", icon: Music, kind: "audio" },
  { id: "archives", label: "Archives", icon: Archive, kind: "archive" },
]

const KIND_ICON: Record<FileKind, LucideIcon> = {
  document: FileText,
  image: ImageIcon,
  video: Video,
  audio: Music,
  archive: Archive,
}

const STORAGE = {
  used: 45.5,
  total: 50,
  breakdown: [
    { label: "Images", gb: 18.2, bar: "bg-chart-1" },
    { label: "Documents", gb: 12.4, bar: "bg-chart-2" },
    { label: "Videos", gb: 9.6, bar: "bg-chart-3" },
    { label: "Other", gb: 5.3, bar: "bg-chart-4" },
  ],
}

const PROVIDERS = [
  { name: "Google Drive", icon: HardDrive, used: 45.5, total: 50 },
  { name: "Dropbox", icon: Box, used: 1.2, total: 3 },
  { name: "OneDrive", icon: Cloud, used: 2.5, total: 3 },
]

const FOLDERS = [
  { name: "Analytics", files: 15 },
  { name: "Assets", files: 345 },
  { name: "Marketing", files: 143 },
]

type RecentFile = {
  id: string
  name: string
  kind: FileKind
  size: string
  members: string[]
  modified: string // ISO date
}

const RECENT_FILES: RecentFile[] = [
  {
    id: "1",
    name: "Competitor Analysis Template",
    kind: "document",
    size: "2.4 MB",
    members: [],
    modified: "2019-09-03",
  },
  {
    id: "2",
    name: "How to Create a Case Study",
    kind: "document",
    size: "860 KB",
    members: ["AM", "CR", "JL"],
    modified: "2019-06-12",
  },
  {
    id: "3",
    name: "Landing Page Structure",
    kind: "image",
    size: "5.1 MB",
    members: ["AM", "CR", "JL", "SK", "TB", "NP", "RD", "LW", "MH", "OE"],
    modified: "2019-07-17",
  },
  {
    id: "4",
    name: "Meeting Report",
    kind: "document",
    size: "1.2 MB",
    members: ["CR", "SK", "TB", "NP", "RD"],
    modified: "2019-08-28",
  },
  {
    id: "5",
    name: "Product Demo",
    kind: "video",
    size: "148 MB",
    members: ["AM", "SK"],
    modified: "2019-08-02",
  },
  {
    id: "6",
    name: "Brand Assets",
    kind: "archive",
    size: "64 MB",
    members: [],
    modified: "2019-05-21",
  },
]

// Fixed locale + UTC so server and client render the same string
const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
})

const formatGB = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(1)} GB`

/* -------------------------------------------------------------------------- */
/*  Small pieces                                                              */
/* -------------------------------------------------------------------------- */

function RowMenu({ label }: { label: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-8 text-muted-foreground"
          aria-label={`Actions for ${label}`}
        >
          <MoreHorizontal className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem>
          <Share2 /> Share
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Download /> Download
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Pencil /> Rename
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive focus:text-destructive">
          <Trash2 className="text-destructive" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function IconTile({
  icon: Icon,
  className,
}: {
  icon: LucideIcon
  className?: string
}) {
  return (
    <span
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground",
        className
      )}
    >
      <Icon className="size-4" />
    </span>
  )
}

function MemberStack({ members }: { members: string[] }) {
  if (members.length === 0) {
    return <span className="text-muted-foreground">Only you</span>
  }
  const shown = members.slice(0, 3)
  const extra = members.length - shown.length
  return (
    <div className="flex items-center">
      <div className="flex -space-x-2">
        {shown.map((m) => (
          <Avatar key={m} className="size-6 border-2 border-background">
            <AvatarFallback className="text-[10px]">{m}</AvatarFallback>
          </Avatar>
        ))}
        {extra > 0 && (
          <Avatar className="size-6 border-2 border-background">
            <AvatarFallback className="bg-secondary text-[10px]">
              +{extra}
            </AvatarFallback>
          </Avatar>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function FileManagerPage() {
  const [active, setActive] = useState("all")
  const [query, setQuery] = useState("")

  const activeKind = TYPES.find((t) => t.id === active)?.kind
  const q = query.trim().toLowerCase()

  const folders = useMemo(
    () => FOLDERS.filter((f) => f.name.toLowerCase().includes(q)),
    [q]
  )
  const files = useMemo(
    () =>
      RECENT_FILES.filter(
        (f) =>
          (!activeKind || f.kind === activeKind) &&
          f.name.toLowerCase().includes(q)
      ),
    [activeKind, q]
  )

  const usedPct = Math.round((STORAGE.used / STORAGE.total) * 100)

  const renderNav = (items: NavItem[]) =>
    items.map((item) => (
      <Button
        key={item.id}
        variant={active === item.id ? "secondary" : "ghost"}
        size="sm"
        aria-current={active === item.id ? "page" : undefined}
        onClick={() => setActive(item.id)}
        className="w-full justify-start gap-2.5 font-normal data-[active=true]:font-medium"
        data-active={active === item.id}
      >
        <item.icon className="size-4 text-muted-foreground" />
        {item.label}
      </Button>
    ))

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">File manager</h1>
          <p className="text-sm text-muted-foreground">
            Browse, share and organise everything across your drives.
          </p>
        </div>

        <div className="flex w-full items-center gap-2 sm:w-auto">
          <div className="relative flex-1 sm:w-72 sm:flex-none">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search files and folders"
              aria-label="Search files and folders"
              className="pl-9"
            />
          </div>
          <Button>
            <Upload className="size-4" />
            Upload
          </Button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[16rem_minmax(0,1fr)]">
        {/* ------------------------------ Sidebar ----------------------------- */}
        <aside className="space-y-4 self-start">
          <nav
            aria-label="File locations"
            className="rounded-xl border bg-card p-2"
          >
            <p className="px-2 pb-1 pt-1.5 text-xs font-medium text-muted-foreground">
              My Drive
            </p>
            <div className="space-y-0.5">{renderNav(LOCATIONS)}</div>

            <p className="px-2 pb-1 pt-4 text-xs font-medium text-muted-foreground">
              File types
            </p>
            <div className="space-y-0.5">{renderNav(TYPES)}</div>
          </nav>

          {/* Storage */}
          <div className="rounded-xl border bg-card p-4">
            <div className="flex items-baseline justify-between">
              <p className="text-sm font-medium">Storage</p>
              <p className="text-xs text-muted-foreground">{usedPct}% used</p>
            </div>

            <div
              role="img"
              aria-label={`${formatGB(STORAGE.used)} of ${formatGB(STORAGE.total)} used`}
              className="mt-3 flex h-2 overflow-hidden rounded-full bg-muted"
            >
              {STORAGE.breakdown.map((s) => (
                <div
                  key={s.label}
                  className={s.bar}
                  style={{ width: `${(s.gb / STORAGE.total) * 100}%` }}
                />
              ))}
            </div>

            <p className="mt-2 text-sm">
              <span className="font-medium">{formatGB(STORAGE.used)}</span>
              <span className="text-muted-foreground">
                {" "}
                of {formatGB(STORAGE.total)}
              </span>
            </p>

            <ul className="mt-3 space-y-1.5 text-xs">
              {STORAGE.breakdown.map((s) => (
                <li key={s.label} className="flex items-center gap-2">
                  <span className={cn("size-2 rounded-full", s.bar)} />
                  <span className="flex-1 text-muted-foreground">
                    {s.label}
                  </span>
                  <span className="tabular-nums">{formatGB(s.gb)}</span>
                </li>
              ))}
            </ul>

            <Button variant="outline" size="sm" className="mt-4 w-full">
              Get more storage
            </Button>
          </div>
        </aside>

        {/* ------------------------------- Main ------------------------------- */}
        <main className="min-w-0 space-y-8">
          {/* Connected drives */}
          <section aria-labelledby="drives-heading">
            <h2 id="drives-heading" className="mb-3 text-sm font-semibold">
              Connected drives
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PROVIDERS.map((p) => {
                const pct = Math.round((p.used / p.total) * 100)
                const nearlyFull = pct >= 90
                return (
                  <div
                    key={p.name}
                    className="rounded-xl border bg-card p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <IconTile icon={p.icon} />
                        <div>
                          <p className="text-sm font-medium">{p.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatGB(p.used)} of {formatGB(p.total)}
                          </p>
                        </div>
                      </div>
                      <RowMenu label={p.name} />
                    </div>

                    <Progress
                      value={pct}
                      aria-label={`${p.name} storage used`}
                      className={cn(
                        "mt-4 h-1.5",
                        nearlyFull &&
                          "[&>div]:bg-destructive [&_[data-slot=progress-indicator]]:bg-destructive"
                      )}
                    />
                    <p
                      className={cn(
                        "mt-2 text-xs",
                        nearlyFull
                          ? "text-destructive"
                          : "text-muted-foreground"
                      )}
                    >
                      {nearlyFull ? `Almost full · ${pct}% used` : `${pct}% used`}
                    </p>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Folders */}
          <section aria-labelledby="folders-heading">
            <h2 id="folders-heading" className="mb-3 text-sm font-semibold">
              Folders
            </h2>
            {folders.length === 0 ? (
              <p className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
                No folders match &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {folders.map((f) => (
                  <div
                    key={f.name}
                    className="flex items-center justify-between gap-2 rounded-xl border bg-card p-4 transition-colors hover:bg-muted/40"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <IconTile
                        icon={Folder}
                        className="bg-primary/10 text-primary"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{f.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {f.files} files
                        </p>
                      </div>
                    </div>
                    <RowMenu label={f.name} />
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Recent files */}
          <section aria-labelledby="recent-heading">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 id="recent-heading" className="text-sm font-semibold">
                {activeKind
                  ? TYPES.find((t) => t.id === active)?.label
                  : "Recent files"}
              </h2>
              <Button variant="outline" size="sm">
                View all
              </Button>
            </div>

            <div className="overflow-hidden rounded-xl border bg-card">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-4">Name</TableHead>
                    <TableHead className="hidden sm:table-cell">
                      Shared with
                    </TableHead>
                    <TableHead className="hidden md:table-cell">
                      Last modified
                    </TableHead>
                    <TableHead className="w-12">
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {files.length === 0 ? (
                    <TableRow className="hover:bg-transparent">
                      <TableCell
                        colSpan={4}
                        className="h-24 text-center text-muted-foreground"
                      >
                        No files found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    files.map((file) => (
                      <TableRow key={file.id}>
                        <TableCell className="pl-4">
                          <div className="flex items-center gap-3">
                            <IconTile icon={KIND_ICON[file.kind]} />
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium">
                                {file.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {file.size}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden text-sm sm:table-cell">
                          <MemberStack members={file.members} />
                        </TableCell>
                        <TableCell className="hidden text-sm text-muted-foreground md:table-cell">
                          {dateFormat.format(new Date(file.modified))}
                        </TableCell>
                        <TableCell className="text-right">
                          <RowMenu label={file.name} />
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}