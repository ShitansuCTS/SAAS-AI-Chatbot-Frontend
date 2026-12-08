"use client"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"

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
import { FileDropzone } from "../../app/(layout-pages)/forms/file-upload/dropzone"

import { Search, Plus, MoreVertical, UserIcon, SettingsIcon, LogOutIcon } from "lucide-react"
import { GlobalLoader } from "@/components/ui/global-loader"

const isFileSource = (source) => {
    const sourceType = source.source_type?.toLowerCase()
    if (sourceType === "website" || sourceType === "qa") return false
    if (["pdf", "txt", "text", "file", "document"].includes(sourceType)) return true

    return /\.(pdf|txt)$/i.test(source.filename || source.name || "")
}

const getFileName = (source) =>
    source.filename || source.name || source.file_name || "-"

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
export default function Files() {
    const [search, setSearch] = useState("")
    const [page, setPage] = useState(1)
    const [open, setOpen] = useState(false)
    const [selected, setSelected] = useState([])
    const [error, setError] = useState("")
    const [sources, setSources] = useState([])
    const [loading, setLoading] = useState(true)
    const [file, setFile] = useState(null)
    const [uploading, setUploading] = useState(false)
    const [deletingId, setDeletingId] = useState(null)
    const [deletingSelected, setDeletingSelected] = useState(false)
    const fileInputRef = useRef(null)
    const PAGE_SIZE = 5

    const filtered = useMemo(() => {
        return sources.filter((source) =>
            `${getFileName(source)} ${source.source_type || ""} ${source.status || ""} ${source.chunks_stored ?? ""}`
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
            setError("This file is not yet saved as a source and cannot be deleted.")
            return
        }

        const sourceName = getFileName(source)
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
            setError("This file is not yet saved as a source and cannot be deleted.")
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
                        `${temporaryCount} file(s) are not yet saved and could not be deleted.`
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
            const fileSources = data.filter(isFileSource)
            setSources((previousSources) => {
                const temporarySources = previousSources.filter(
                    (source) => source.isTemporary
                )
                const sourcesToKeep = temporarySources.filter(
                    (temporarySource) =>
                        temporarySource.status !== "ready" ||
                        !fileSources.some(
                            (source) =>
                                getFileName(source) === temporarySource.filename
                        )
                )
                const loadedSources = fileSources
                    .filter(
                        (source) =>
                            !sourcesToKeep.some(
                                (temporarySource) =>
                                    getFileName(source) === temporarySource.filename
                            )
                    )
                    .map((source) => {
                        const completedSource = temporarySources.find(
                            (temporarySource) =>
                                temporarySource.status === "ready" &&
                                getFileName(source) === temporarySource.filename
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

    const handleBoxClick = () => {
        fileInputRef.current?.click()
    }

    const handleDragOver = (event) => {
        event.preventDefault()
    }

    const handleDrop = (event) => {
        event.preventDefault()
        handleFileSelect(event.dataTransfer.files)
    }

    const handleFileSelect = (files) => {
        const selectedFile = files?.[0]
        if (!selectedFile) return

        if (!/\.(pdf|txt)$/i.test(selectedFile.name)) {
            setFile(null)
            setError("Only PDF or TXT files are supported.")
            if (fileInputRef.current) fileInputRef.current.value = ""
            return
        }

        setError("")
        setFile(selectedFile)
    }

    async function handleFileUpload(event) {
        event.preventDefault()
        if (!file) {
            setError("Please select a PDF or TXT file.")
            return
        }

        const selectedFile = file
        const fileName = selectedFile.name
        const fileType = fileName.split(".").pop().toLowerCase()
        const pendingId = `uploading-${Date.now()}`
        const formData = new FormData()
        formData.append("file", selectedFile)

        setError("")
        setUploading(true)
        setOpen(false)
        setPage(1)
        setSources((prev) => [
            {
                id: pendingId,
                name: fileName,
                filename: fileName,
                source_type: fileType,
                chunks_stored: 0,
                created_at: new Date().toISOString(),
                status: "processing",
                isTemporary: true,
            },
            ...prev,
        ])

        try {
            const response = await fetch(`${API_URL}/api/upload-document`, {
                method: "POST",
                body: formData,
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.detail || "Document upload failed.")
            }

            setSources((prev) =>
                prev.map((source) =>
                    source.id === pendingId
                        ? {
                            ...source,
                            name: data.filename || fileName,
                            filename: data.filename || fileName,
                            status: "ready",
                            chunks_stored: data.chunks_stored ?? 0,
                        }
                        : source
                )
            )
            setFile(null)
            if (fileInputRef.current) fileInputRef.current.value = ""
            await loadSources()
        } catch (uploadError) {
            const message = uploadError instanceof Error
                ? uploadError.message
                : "Document upload failed."
            setError(message)
            setSources((prev) =>
                prev.map((source) =>
                    source.id === pendingId
                        ? { ...source, status: "failed" }
                        : source
                )
            )
        } finally {
            setUploading(false)
        }
    }


    return (
        <div className="space-y-6">

            <Card>
                <CardHeader>
                    <CardTitle>File List</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">

                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="relative w-[260px]">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Search files..."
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
                            <Button onClick={() => setOpen(true)} disabled={uploading}>
                                <Plus className="mr-1 h-4 w-4" />
                                Add File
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
                                    <TableHead>File Type</TableHead>
                                    <TableHead>File Name</TableHead>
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
                                            {(source.source_type ||
                                                getFileName(source).split(".").pop() ||
                                                "-").toUpperCase()}
                                        </TableCell>
                                        <TableCell>{getFileName(source)}</TableCell>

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
                                                            console.log("View file source", source.id)
                                                        }}
                                                    >
                                                        <UserIcon className="mr-2 h-4 w-4" />
                                                        View
                                                    </DropdownMenuItem>

                                                    <DropdownMenuItem
                                                        onClick={() => {
                                                            console.log("Edit file source", source.id)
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
                            <SheetTitle>Upload New File</SheetTitle>
                        </SheetHeader>

                        <form onSubmit={handleFileUpload} className="mt-6 space-y-4">
                            <FileDropzone
                                fileInputRef={fileInputRef}
                                handleBoxClick={handleBoxClick}
                                handleDragOver={handleDragOver}
                                handleDrop={handleDrop}
                                handleFileSelect={handleFileSelect}
                                accept=".pdf,.txt,application/pdf,text/plain"
                                title="Upload a document"
                                fileDetails="(PDF or TXT)"
                            />

                            {file && (
                                <p className="px-6 text-sm text-muted-foreground">
                                    Selected: {file.name}
                                </p>
                            )}

                            <div className="flex justify-end gap-2 pt-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => {
                                        setFile(null)
                                        if (fileInputRef.current) {
                                            fileInputRef.current.value = ""
                                        }
                                        setOpen(false)
                                    }}
                                >
                                    Discard
                                </Button>
                                <Button type="submit" disabled={uploading || !file}>
                                    {uploading ? "Uploading..." : "Upload File"}
                                </Button>
                            </div>
                        </form>
                    </SheetContent>
                </Sheet>
            </Card>
        </div>
    )
}

