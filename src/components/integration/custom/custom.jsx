"use client"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
    ArrowLeft,
    Mail,
    Phone,
    MapPin,
    Calendar,
    ShoppingBag,
    DollarSign,
    MessageSquare,
    Edit2,
    Trash2,
    Code2,
    Copy,
    Check,
} from "lucide-react"
import { useMemo, useState } from "react"

const countryData = {
    pk: { name: "Pakistan", code: "pk" },
    ca: { name: "Canada", code: "ca" },
    it: { name: "Italy", code: "it" },
    de: { name: "Germany", code: "de" },
    cn: { name: "China", code: "cn" },
    us: { name: "United States", code: "us" },
    uk: { name: "United Kingdom", code: "gb" },
    fr: { name: "France", code: "fr" },
    au: { name: "Australia", code: "au" },
    jp: { name: "Japan", code: "jp" },
};

const customerDetails = {
    id: 1,
    name: "John Doe",
    image1: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1kYbgCHtWhxikoowDz-3E2ZFCJvMNNUVMIUO3tqaQLQ&s",
    image2: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBGVgtG8xWjDdsBRk4YANqvntE-GDo-27e079NwIUMAQ&s=10",
    image3: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJwZIex5hjq3kEFn4AdQJuzaDaO2rfcPbXNwqNxbwTghVk2WFVX0WtJ4V2&s=10",
    image4:"https://www.pngpacks.com/uploads/data/280/IMG_iQzjBZhmS8AD.png",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    country: "us",
    joinDate: "2024-01-15",
    totalOrders: 8,
    totalSpent: "$1,250.50",
    status: "Active",
    recentOrders: [
        {
            id: "ORD-001",
            date: "2024-02-05",
            status: "Completed",
            items: 3,
            total: "$156.00",
        },
        {
            id: "ORD-002",
            date: "2024-01-28",
            status: "Completed",
            items: 2,
            total: "$89.50",
        },
        {
            id: "ORD-003",
            date: "2024-01-15",
            status: "Completed",
            items: 3,
            total: "$245.75",
        },
    ],
    activity: [
        { date: "Click the Copy embed code button above.", action: "Copy the embed code" },
        { date: "Open your website's HTML file or website editor.", action: "Open your website" },
        { date: "Paste the code just before the closing body tag and publish your website.", action: "Paste and publish" },
    ],
}

const statusClass = (status) => {
    switch (status) {
        case "Active":
            return "bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400"
        case "Inactive":
            return "bg-gray-100 text-gray-600 dark:bg-gray-500/20 dark:text-gray-400"
        case "Suspended":
            return "bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400"
        default:
            return "bg-muted text-muted-foreground"
    }
}

export default function Custom() {


    const [copied, setCopied] = useState(false);

    const apiUrl = (
        process.env.NEXT_PUBLIC_API_BASE_URL ||
        "https://api.testctsl.in"
    ).replace(/\/+$/, "");

    const chatbotId = "crushaders-main";

    const embedCode = useMemo(
        () =>
            `<script
  src="${apiUrl}/static/widget/chat-widget.js"
  data-chatbot-id="${chatbotId}"
  data-widget-path="/widget/frame"
  defer
></script>`,
        [apiUrl]
    );

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(embedCode);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            alert("Unable to copy. Please copy the code manually.");
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            {/* <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>

                    <div>
                        <h2 className="text-2xl font-semibold">
                            {customerDetails.name}
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Customer ID: #{customerDetails.id}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm">
                        <Edit2 className="mr-1 h-4 w-4" />
                        Edit
                    </Button>

                    <Button variant="destructive" size="sm">
                        <Trash2 className="mr-1 h-4 w-4" />
                        Delete
                    </Button>

                    <Badge className={statusClass(customerDetails.status)} variant="outline">
                        {customerDetails.status}
                    </Badge>
                </div>
            </div> */}

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    {/* RECENT ORDERS */}
                    <Card className="overflow-hidden">
                        <CardHeader className="flex flex-row items-center justify-between border-b">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-blue-50 p-2">
                                    <Code2 className="h-5 w-5 text-blue-600" />
                                </div>

                                <div>
                                    <CardTitle>Website embed code</CardTitle>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Copy and paste this code into your website.
                                    </p>
                                </div>
                            </div>

                            <Badge variant="secondary">JavaScript</Badge>
                        </CardHeader>

                        <CardContent className="p-5">
                            <div className="overflow-x-auto rounded-lg bg-[#111827] p-5">
                                <pre className="whitespace-pre-wrap break-all text-sm leading-7 text-green-300">
                                    <code>{embedCode}</code>
                                </pre>
                            </div>

                            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-xs text-muted-foreground">
                                    Paste before the closing &lt;/body&gt; tag.
                                </p>

                                <Button
                                    onClick={handleCopy}
                                    className={copied ? "bg-green-600 hover:bg-green-700" : ""}
                                >
                                    {copied ? (
                                        <>
                                            <Check className="mr-2 h-4 w-4" />
                                            Copied!
                                        </>
                                    ) : (
                                        <>
                                            <Copy className="mr-2 h-4 w-4" />
                                            Copy embed code
                                        </>
                                    )}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* ACTIVITY TIMELINE */}
                    <Card>
                        <CardHeader>
                            <CardTitle>How to install</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {customerDetails.activity.map((item, idx) => (
                                <div key={idx} className="flex gap-4 pb-4 last:pb-0">
                                    <div className="relative">
                                        <div className="h-3 w-3 rounded-full bg-green-600 mt-1.5" />
                                        {idx !== customerDetails.activity.length - 1 && (
                                            <div className="absolute top-3 left-1.5 h-12 w-0.5 bg-border" />
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">{item.action}</p>
                                        <p className="text-xs text-muted-foreground">{item.date}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    {/* PROFILE */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Tech Stack Supported</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-start gap-2">
                                <img
                                    src={customerDetails.image1}
                                    alt={customerDetails.name}
                                    className="h-16 w-16 rounded-full border-2 object-cover"
                                />
                                <img
                                    src={customerDetails.image2}
                                    alt={customerDetails.name}
                                    className="h-16 w-16 rounded-full border-2 object-cover"
                                />
                                <img
                                    src={customerDetails.image3}
                                    alt={customerDetails.name}
                                    className="h-16 w-16 rounded-full border-2 object-cover"
                                />
                                <img
                                    src={customerDetails.image4}
                                    alt={customerDetails.name}
                                    className="h-16 w-16 rounded-full border-2 object-cover"
                                />
                            </div>
                        
                        </CardContent>
                    </Card>

                 
                </div>
            </div>
        </div>
    )
}
