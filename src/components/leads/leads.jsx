"use client"

import { useEffect, useMemo, useState, useCallback } from "react"
import * as XLSX from "xlsx";
import { toast } from "sonner";
import {
    ArrowDownToLine,
    CalendarDays,
    Eye,
    Mail,
    MoreVertical,
    Phone,
    RefreshCw,
    ShieldCheck,
    UserRound,
    Users,
} from "lucide-react"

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
import { Badge } from "@/components/ui/badge"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"
import { Search } from "lucide-react"
import { GlobalLoader } from "@/components/ui/global-loader";

const API_URL = (
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"
).replace(/\/$/, "")

const PAGE_SIZE = 4

const getApiError = (data) => {
    const detail = Array.isArray(data?.detail) ? data.detail[0]?.msg : data?.detail
    return typeof detail === "string" ? detail : "Unable to load leads."
}

const getLeadRecords = (data) => {
    if (Array.isArray(data)) return data
    if (Array.isArray(data?.leads)) return data.leads
    if (Array.isArray(data?.items)) return data.items
    if (Array.isArray(data?.data)) return data.data
    if (Array.isArray(data?.data?.leads)) return data.data.leads
    throw new Error("The leads response had an unexpected format.")
}

const toBoolean = (value) =>
    value === true ||
    value === 1 ||
    ["true", "1", "yes", "accepted"].includes(
        String(value).trim().toLowerCase()
    )

const normalizeLead = (lead, index) => ({
    id: String(lead.id ?? lead.lead_id ?? lead.session_id ?? `lead-${index}`),
    sessionId: String(lead.session_id ?? ""),
    name: lead.name ?? lead.full_name ?? lead.customer_name ?? "",
    email: lead.email ?? "",
    phone: lead.phone ?? "",
    consent: toBoolean(lead.consent ?? lead.has_consent),
    createdAt: lead.created_at ?? lead.submitted_at ?? lead.createdAt ?? "",
    status: lead.status ?? "",
})

const formatLeadDate = (value) => {
    if (!value) return "—"
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return String(value)
    return date.toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
    })
}

const statusClass = (consent) =>
    consent
        ? "bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400 border-green-500/30"
        : "bg-yellow-100 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400 border-yellow-500/30"

export default function Leads() {
    const [leads, setLeads] = useState([])
    const [search, setSearch] = useState("")
    const [page, setPage] = useState(1)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [selectedLead, setSelectedLead] = useState(null)
    const [detailsOpen, setDetailsOpen] = useState(false)
    const [refreshing, setRefreshing] = useState(false);
    const fetchLeads = useCallback(async (isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError("");

            const response = await fetch(`${API_URL}/api/admin/leads`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(getApiError(data));
            }

            const records = getLeadRecords(data).map(normalizeLead);

            setLeads(records);
            setPage(1);

            if (isRefresh) {
                toast.success("Leads refreshed successfully!");
            }
        } catch (requestError) {
            const message = requestError.message || "Unable to load leads.";
            setError(message);

            if (isRefresh) {
                toast.error(message);
            }
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchLeads();
    }, [fetchLeads]);

    const filtered = useMemo(() => {
        const query = search.trim().toLowerCase()
        if (!query) return leads
        return leads.filter((lead) =>
            [
                lead.id,
                lead.sessionId,
                lead.name,
                lead.email,
                lead.phone,
                lead.status,
                lead.consent ? "consented" : "not consented",
            ]
                .join(" ")
                .toLowerCase()
                .includes(query)
        )
    }, [leads, search])

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
    const start = (page - 1) * PAGE_SIZE
    const paginated = filtered.slice(start, start + PAGE_SIZE)

    const stats = [
        {
            icon: <Users className="h-6 w-6 text-sky-600" />,
            value: leads.length,
            label: "Total Leads",
        },
        {
            icon: <Mail className="h-6 w-6 text-emerald-600" />,
            value: leads.filter((lead) => lead.email).length,
            label: "With Email",
        },
        {
            icon: <Phone className="h-6 w-6 text-amber-600" />,
            value: leads.filter((lead) => lead.phone).length,
            label: "With Phone",
        },
        {
            icon: <ShieldCheck className="h-6 w-6 text-rose-600" />,
            value: leads.filter((lead) => lead.consent).length,
            label: "Consent Given",
        },
    ]

    const openLeadDetails = (lead) => {
        setSelectedLead(lead)
        setDetailsOpen(true)
    }


    const exportLeads = () => {
        if (leads.length === 0) {
            toast.error("No leads available to export.");
            return;
        }

        const exportData = leads.map((lead, index) => ({
            "Sl. No.": index + 1,
            "Session ID": lead.sessionId || lead.id,
            "Customer Name": lead.name || "",
            "Email": lead.email || "",
            "Phone": lead.phone || "",
            "Consent": lead.consent ? "Given" : "Not Given",
            "Status": lead.status || "",
            "Created At": formatLeadDate(lead.createdAt),
        }));

        const worksheet = XLSX.utils.json_to_sheet(exportData);
        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(workbook, worksheet, "Leads");

        XLSX.writeFile(
            workbook,
            `leads-report-${new Date().toISOString().slice(0, 10)}.xlsx`
        );

        toast.success("Leads exported successfully!");
    };





    const copyToClipboard = async (value) => {
        if (!value) return;

        try {
            await navigator.clipboard.writeText(String(value));
            toast.success("Copied to clipboard!");
        } catch {
            toast.error("Failed to copy. Please try again.");
        }
    };
    return (
        <div className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                    <LeadStatCard
                        key={stat.label}
                        icon={stat.icon}
                        value={loading ? "—" : stat.value}
                        label={stat.label}
                    />
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Leads ({filtered.length})</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="relative w-full max-w-[320px]">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Search leads..."
                                className="pl-9"
                                value={search}
                                onChange={(event) => {
                                    setSearch(event.target.value)
                                    setPage(1)
                                }}
                            />
                        </div>
                        <div className="flex shrink-0 flex-wrap items-center gap-2">
                            <Button
                                variant="outline"
                                className="gap-2"
                                onClick={exportLeads}
                                disabled={loading || leads.length === 0}
                            >
                                <ArrowDownToLine className="size-4" />
                                Export Excel
                            </Button>

                            <Button
                                className="gap-2"
                                onClick={() => fetchLeads(true)}
                                disabled={loading || refreshing}
                            >
                                <RefreshCw className={`size-4 ${refreshing ? "animate-spin" : ""}`} />
                                {refreshing ? "Refreshing..." : "Refresh Data"}
                            </Button>
                        </div>
                    </div>

                    {error ? (
                        <div className="rounded-md border border-destructive/30 p-6 text-center text-sm text-destructive" role="alert">
                            {error}
                        </div>
                    ) : loading ? (
                        <GlobalLoader
                            open={loading}
                            message="Loading your website preview..."
                        />
                    ) : paginated.length === 0 ? (
                        <div className="rounded-md border p-6 text-center text-muted-foreground">
                            {search ? "No matching leads found." : "No leads have been captured yet."}
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Session Id</TableHead>
                                    <TableHead>Customer</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Phone</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {paginated.map((lead) => (
                                    <TableRow key={lead.id}>
                                        <TableCell
                                            className="max-w-[150px]"
                                            title={lead.sessionId || lead.id}
                                        >
                                            <Badge
                                                variant="outline"
                                                className="max-w-[140px] truncate font-mono text-xs font-normal text-green-600 bg-green-100/50 border-green-600/30 dark:text-green-400 dark:bg-green-500/20 dark:border-green-500/30 cursor-pointer"
                                                onClick={() => copyToClipboard(lead.sessionId || lead.id)}
                                                
                                            >
                                                {lead.sessionId.slice(0, 8) || lead.id}
                                            </Badge>
                                        </TableCell>

                                        <TableCell>
                                            <div className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer"
                                                onClick={() => copyToClipboard(lead.name || "—")}
                                            >
                                                <UserRound className="h-4 w-4 shrink-0 text-black" />
                                                <span className="font-medium">
                                                    {lead.name || "—"}
                                                </span>
                                            </div>
                                        </TableCell>

                                        <TableCell>
                                            <div className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer"
                                                onClick={() => copyToClipboard(lead.email || "—")}
                                            >
                                                <Mail className="h-4 w-4 shrink-0 text-black" />
                                                <span>{lead.email || "—"}</span>
                                            </div>
                                        </TableCell>

                                        <TableCell>
                                            <div className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer"
                                                onClick={() => copyToClipboard(lead.phone || "—")}
                                            >
                                                <Phone className="h-4 w-4 shrink-0 text-black" />
                                                <span>{lead.phone || "—"}</span>
                                            </div>
                                        </TableCell>

                                        <TableCell>
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <CalendarDays className="h-4 w-4 shrink-0 text-black" />
                                                <span>{formatLeadDate(lead.createdAt)}</span>
                                            </div>
                                        </TableCell>

                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8 rounded-full border-gray-300 dark:border-gray-700"
                                                        aria-label={`View ${lead.name || "lead"} details`}
                                                    >
                                                        <MoreVertical className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>

                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem
                                                        onClick={() => openLeadDetails(lead)}
                                                    >
                                                        <Eye className="mr-2 h-4 w-4" />
                                                        View details
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}

                    {!loading && !error && (
                        <div className="flex items-center justify-between pt-2">
                            <span className="text-sm text-muted-foreground">
                                Results {filtered.length === 0 ? 0 : start + 1}–
                                {Math.min(start + PAGE_SIZE, filtered.length)} of{" "}
                                {filtered.length}
                            </span>
                            <div className="flex gap-2">
                                <Button
                                    size="sm"
                                    disabled={page === 1}
                                    onClick={() => setPage((currentPage) => currentPage - 1)}
                                >
                                    Prev
                                </Button>
                                <Button
                                    size="sm"
                                    disabled={page >= totalPages}
                                    onClick={() => setPage((currentPage) => currentPage + 1)}
                                >
                                    Next
                                </Button>
                            </div>
                        </div>
                    )}
                </CardContent>

                <Sheet open={detailsOpen} onOpenChange={setDetailsOpen}>
                    <SheetContent side="right" className="w-[420px] overflow-y-auto">
                        <SheetHeader>
                            <SheetTitle>Lead Details</SheetTitle>
                        </SheetHeader>

                        {selectedLead && (
                            <div className="mt-6 space-y-4">
                                {[
                                    ["Name", selectedLead.name],
                                    ["Email", selectedLead.email],
                                    ["Phone", selectedLead.phone],
                                    ["Session ID", selectedLead.sessionId],
                                    ["Submitted", formatLeadDate(selectedLead.createdAt)],
                                    ["Consent", selectedLead.consent ? "Given" : "Not given"],
                                ].map(([label, value]) => (
                                    <div key={label} className="space-y-1">
                                        <p className="text-sm font-medium">{label}</p>
                                        <p className="break-all text-sm text-muted-foreground">
                                            {value || "—"}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </SheetContent>
                </Sheet>
            </Card>
        </div>
    )
}

function LeadStatCard({ icon, value, label }) {
    return (
        <Card>
            <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border">
                    {icon}
                </div>

                <div>
                    <h3 className="text-2xl font-semibold">{value}</h3>
                    <p className="text-md text-muted-foreground">{label}</p>
                </div>
            </CardContent>
        </Card>
    )
}
