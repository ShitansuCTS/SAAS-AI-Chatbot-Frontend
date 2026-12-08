
"use client"

import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface GlobalLoaderProps {
    open?: boolean
    message?: string
    className?: string
}

export function GlobalLoader({
    open = true,
    message = "Loading, please wait...",
    className,
}: GlobalLoaderProps) {
    if (!open) return null

    return (
        <div
            className={cn(
                "fixed inset-0 z-[9999] flex items-center justify-center",
                "bg-white/40 backdrop-blur-xs",
                "animate-in fade-in-0 duration-200",
                className
            )}
            role="status"
            aria-live="polite"
        >
            <div className="flex flex-col items-center gap-3">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
                <p className="text-xs font-medium text-foreground/80">
                    L o a d i n g . . .
                </p>
            </div>
        </div>
    )
}
