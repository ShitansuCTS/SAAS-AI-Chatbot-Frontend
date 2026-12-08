"use client"
import { useCallback, useEffect, useMemo, useState } from "react"

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"
import { GlobalLoader } from "@/components/ui/global-loader"

import { Label } from "@/components/ui/label"
import { Search, Plus, MoreVertical, UserIcon, SettingsIcon, LogOutIcon } from "lucide-react"

const statusClass = (status) => {
    switch (status?.toLowerCase()) {
        case "ready":
        case "completed":
            return "bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400 border-green-500/30"
        case "pending":
            return "bg-yellow-100 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400 border-yellow-500/30"
        case "processing":
        case "crawling":
            return "bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 border-blue-500/30"
        case "cancelled":
        case "failed":
        case "error":
            return "bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400 border-red-500/30"
        default:
            return "bg-gray-100 text-gray-600 dark:bg-gray-500/20 dark:text-gray-400 border-gray-500/30"
    }
}
const API_URL = (
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"
).replace(/\/$/, "");
export default function Websites() {
    const [search, setSearch] = useState("")
    const [page, setPage] = useState(1)
    const [open, setOpen] = useState(false)
    const [selected, setSelected] = useState([])
    const [error, setError] = useState("")
    const [sources, setSources] = useState([])
    const [loading, setLoading] = useState(true)
    const [url, setUrl] = useState("")
    const [crawling, setCrawling] = useState(false)
    const [deletingId, setDeletingId] = useState(null)
    const [deletingSelected, setDeletingSelected] = useState(false)
    const PAGE_SIZE = 5

    const filtered = useMemo(() => {
        return sources.filter((source) =>
            `${source.name || ""} ${source.url || ""} ${source.status || ""} ${source.chunks_stored ?? ""}`
                .toLowerCase()
                .includes(search.toLowerCase())
        )
    }, [search, sources])

    const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
    const start = (page - 1) * PAGE_SIZE
    const paginated = filtered.slice(start, start + PAGE_SIZE)

    const handleSelectAll = () => {
        if (selected.length === paginated.length) {
            setSelected([])
        } else {
            setSelected(paginated.map((source) => source.id))
        }
    }

    const handleSelectOne = (id) => {
        setSelected((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        )
    }

    async function deleteSourceRequest(source) {
        const response = await fetch(
            `${API_URL}/api/admin/sources/${encodeURIComponent(source.id)}`,
            {
                method: "DELETE",
            }
        )

        if (response.status === 204) {
            return
        }

        let data = {}

        try {
            data = await response.json()
        } catch {
            // The API may return a non-JSON error response.
        }

        if (response.status === 409) {
            throw new Error(
                data.detail ||
                "This source is still being processed. Please try again later."
            )
        }

        throw new Error(
            data.detail || `Failed to delete source (${response.status}).`
        )
    }

    async function handleDeleteSource(source) {
        if (source.isTemporary) {
            setError("This website is not yet saved as a source and cannot be deleted.")
            return
        }

        const sourceName = source.name || source.url
        const confirmed = window.confirm(
            `Are you sure you want to delete "${sourceName}"?\n\nThis will permanently remove the source and its associated Qdrant chunks.`
        )

        if (!confirmed) return

        setError("")
        setDeletingId(source.id)

        try {
            await deleteSourceRequest(source)
            setSources((previousSources) =>
                previousSources.filter((item) => item.id !== source.id)
            )
            setSelected((previousSelected) =>
                previousSelected.filter((id) => id !== source.id)
            )
        } catch (requestError) {
            setError(
                requestError instanceof Error
                    ? requestError.message
                    : "Could not delete the source."
            )
        } finally {
            setDeletingId(null)
        }
    }

    async function handleDeleteSelected() {
        const selectedSources = sources.filter((source) =>
            selected.includes(source.id)
        )
        const deletableSources = selectedSources.filter(
            (source) => !source.isTemporary
        )
        const temporaryCount = selectedSources.length - deletableSources.length

        if (deletableSources.length === 0) {
            setError("This website is not yet saved as a source and cannot be deleted.")
            return
        }

        const confirmed = window.confirm(
            `Are you sure you want to delete ${deletableSources.length} selected source(s)? This will permanently remove them and their associated Qdrant chunks.`
        )

        if (!confirmed) return

        setError("")
        setDeletingSelected(true)
        const deletedIds = []
        const failures = []

        try {
            for (const source of deletableSources) {
                try {
                    await deleteSourceRequest(source)
                    deletedIds.push(source.id)
                } catch (requestError) {
                    failures.push(
                        requestError instanceof Error
                            ? requestError.message
                            : "Could not delete a source."
                    )
                }
            }

            setSources((previousSources) =>
                previousSources.filter((source) => !deletedIds.includes(source.id))
            )
            setSelected((previousSelected) =>
                previousSelected.filter((id) => !deletedIds.includes(id))
            )

            if (failures.length > 0 || temporaryCount > 0) {
                const messages = []
                if (failures.length > 0) messages.push(failures[0])
                if (temporaryCount > 0) {
                    messages.push(
                        `${temporaryCount} website(s) are not yet saved and could not be deleted.`
                    )
                }
                setError(messages.join(" "))
            }
        } finally {
            setDeletingSelected(false)
        }
    }

    const isAllSelected = paginated.length > 0 && selected.length === paginated.length

    // Load all saved sources
    const loadSources = useCallback(async () => {
        setError("");
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/api/admin/sources`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || "Could not load sources.");
            }
            const websiteSources = data.filter(
                (source) => source.source_type?.toLowerCase() === "website"
            )
            setSources((previousSources) => {
                const temporarySources = previousSources.filter(
                    (source) => source.isTemporary
                )
                const sourcesToKeep = temporarySources.filter(
                    (temporarySource) =>
                        temporarySource.status !== "ready" ||
                        !websiteSources.some(
                            (source) =>
                                (source.url || source.name) === temporarySource.url
                        )
                )
                const loadedSources = websiteSources
                    .filter(
                        (source) =>
                            !sourcesToKeep.some(
                                (temporarySource) =>
                                    (source.url || source.name) === temporarySource.url
                            )
                    )
                    .map((source) => {
                        const completedSource = temporarySources.find(
                            (temporarySource) =>
                                temporarySource.status === "ready" &&
                                (source.url || source.name) === temporarySource.url
                        )
                        return completedSource
                            ? {
                                ...source,
                                status: "ready",
                                chunks_stored: completedSource.chunks_stored,
                            }
                            : source
                    })

                return [...sourcesToKeep, ...loadedSources]
            })

            console.log("Loaded sources:", data);

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Could not load sources."
            );
        } finally {
            setLoading(false);
        }
    }, []);
    useEffect(() => {
        loadSources();
    }, [loadSources]);

    async function handleWebsiteSubmit(event) {
        event.preventDefault()
        const websiteUrl = url.trim()
        const pendingId = `crawling-${Date.now()}`

        setError("")
        setCrawling(true)
        setOpen(false)
        setPage(1)
        setSources((prev) => [
            {
                id: pendingId,
                name: websiteUrl,
                url: websiteUrl,
                source_type: "website",
                chunks_stored: 0,
                created_at: new Date().toISOString(),
                status: "crawling",
                isTemporary: true,
            },
            ...prev,
        ])

        try {
            const response = await fetch(`${API_URL}/api/admin/sources/websites`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    url: websiteUrl,
                    max_pages: 10,
                }),
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.detail || "Website crawl failed.")
            }

            setSources((prev) =>
                prev.map((source) =>
                    source.id === pendingId
                        ? {
                            ...source,
                            status: "ready",
                            chunks_stored: data.chunks_stored ?? 0,
                        }
                        : source
                )
            )
            setUrl("")
            await loadSources()
        } catch (requestError) {
            const message =
                requestError instanceof Error
                    ? requestError.message
                    : "Website crawl failed."
            setError(message)
            setSources((prev) =>
                prev.map((source) =>
                    source.id === pendingId
                        ? { ...source, status: "failed" }
                        : source
                )
            )
        } finally {
            setCrawling(false)
        }
    }


    return (
        <div className="space-y-6">

            <Card>
                <CardHeader>
                    <CardTitle>Website List</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">

                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="relative w-[260px]">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Search sites..."
                                className="pl-9"
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value)
                                    setPage(1)
                                }}
                            />
                        </div>

                        <div className="flex gap-2">
                            {selected.length > 0 && (
                                <Button
                                    variant="destructive"
                                    size="sm"
                                    onClick={handleDeleteSelected}
                                    disabled={deletingSelected || deletingId !== null}
                                >
                                    {deletingSelected
                                        ? "Deleting..."
                                        : `Delete Selected (${selected.length})`}
                                </Button>
                            )}
                            <Button onClick={() => setOpen(true)} disabled={crawling}>
                                <Plus className="mr-1 h-4 w-4" />
                                Add Website
                            </Button>
                        </div>
                    </div>

                    {error && (
                        <div
                            role="alert"
                            className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
                        >
                            {error}
                        </div>
                    )}

                    {paginated.length === 0 ? (
                        <div className="rounded-md border p-6 text-center text-muted-foreground">
                            {loading
                                ? <GlobalLoader
                                    open={loading}
                                    message="Loading your website preview..."
                                />
                                : error || "No matching websites found."}
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-10">
                                        <Checkbox
                                            checked={isAllSelected}
                                            onCheckedChange={handleSelectAll}
                                        />
                                    </TableHead>
                                    <TableHead>SL No.</TableHead>
                                    <TableHead>Source Type</TableHead>
                                    <TableHead>Website URL</TableHead>
                                    <TableHead>Chunks</TableHead>
                                    <TableHead>Created At</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {paginated.map((source, index) => (
                                    <TableRow key={source.id}>
                                        <TableCell>
                                            <Checkbox
                                                checked={selected.includes(source.id)}
                                                onCheckedChange={() => handleSelectOne(source.id)}
                                            />
                                        </TableCell>

                                        <TableCell className="font-medium">
                                            {start + index + 1}
                                        </TableCell>

                                        <TableCell>
                                            {source.source_type || source.name || "-"}
                                        </TableCell>
                                        <TableCell>{source.url || source.name || "-"}</TableCell>

                                        <TableCell>{source.chunks_stored ?? 0}</TableCell>
                                        <TableCell>
                                            {source.created_at
                                                ? String(source.created_at).slice(0, 10)
                                                : "-"}
                                        </TableCell>

                                        <TableCell>
                                            <Badge className={statusClass(source.status)} variant="outline">
                                                {source.status || "Unknown"}
                                            </Badge>
                                        </TableCell>

                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8 rounded-full border-gray-300 dark:border-gray-700"
                                                    >
                                                        <MoreVertical className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>

                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem
                                                        onClick={() => {
                                                            console.log("View website source", source.id)
                                                        }}
                                                    >
                                                        <UserIcon className="mr-2 h-4 w-4" />
                                                        View
                                                    </DropdownMenuItem>

                                                    <DropdownMenuItem
                                                        onClick={() => {
                                                            console.log("Edit website source", source.id)
                                                        }}
                                                    >
                                                        <SettingsIcon className="mr-2 h-4 w-4" />
                                                        Edit
                                                    </DropdownMenuItem>

                                                    <DropdownMenuSeparator />

                                                    <DropdownMenuItem
                                                        className="text-red-600 focus:text-red-600"
                                                        disabled={
                                                            source.isTemporary ||
                                                            deletingId === source.id ||
                                                            deletingSelected
                                                        }
                                                        onClick={() => handleDeleteSource(source)}
                                                    >
                                                        <LogOutIcon className="mr-2 h-4 w-4" />
                                                        {deletingId === source.id
                                                            ? "Deleting..."
                                                            : "Delete"}
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}

                    <div className="flex items-center justify-between pt-2">
                        <span className="text-sm text-muted-foreground">
                            Result {start + 1}–
                            {Math.min(start + PAGE_SIZE, filtered.length)} of{" "}
                            {filtered.length}
                        </span>

                        <div className="flex gap-2">
                            <Button
                                size="sm"
                                disabled={page === 1}
                                onClick={() => setPage((p) => p - 1)}
                            >
                                Prev
                            </Button>
                            <Button
                                size="sm"
                                disabled={page === totalPages}
                                onClick={() => setPage((p) => p + 1)}
                            >
                                Next
                            </Button>
                        </div>
                    </div>

                </CardContent>

                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetContent side="right" className="w-[420px] overflow-y-auto">
                        <SheetHeader>
                            <SheetTitle>Add New Website</SheetTitle>
                        </SheetHeader>

                        <form onSubmit={handleWebsiteSubmit} className="mt-6 space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="website-url">Website URL</Label>
                                <Input
                                    id="website-url"
                                    type="url"
                                    placeholder="https://your-public-website.com"
                                    value={url}
                                    onChange={(event) => setUrl(event.target.value)}
                                    required
                                    disabled={crawling}
                                />
                            </div>

                            <div className="flex justify-end gap-2 pt-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setOpen(false)}
                                >
                                    Discard
                                </Button>
                                <Button type="submit" disabled={crawling}>
                                    {crawling ? "Crawling..." : "Crawl Website"}
                                </Button>
                            </div>
                        </form>
                    </SheetContent>
                </Sheet>
            </Card>
        </div>
    )
}

