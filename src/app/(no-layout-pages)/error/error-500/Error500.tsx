"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useTheme } from "next-themes"
import { Check, Copy, Database, Globe, Home, Moon, Pause, Play, RotateCw, Server, Sun } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const RETRY_SECONDS = 30

type Status = "operational" | "degraded" | "down"

// Demo data. Replace with a real status endpoint.
const systems: { name: string; status: Status; icon: typeof Server }[] = [
  { name: "API", status: "down", icon: Server },
  { name: "Database", status: "degraded", icon: Database },
  { name: "CDN", status: "operational", icon: Globe },
]

const dot: Record<Status, string> = {
  operational: "bg-emerald-500",
  degraded: "bg-amber-500",
  down: "bg-destructive",
}

export default function Error500({
  error,
  reset,
}: {
  error?: Error & { digest?: string }
  reset?: () => void
}) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [seconds, setSeconds] = useState(RETRY_SECONDS)
  const [paused, setPaused] = useState(false)
  const [copied, setCopied] = useState(false)

  const errorId = error?.digest ?? "ERR-8F3A21"

  useEffect(() => setMounted(true), [])

  const retry = () => {
    setSeconds(RETRY_SECONDS)
    if (reset) reset()
    else window.location.reload()
  }

  // Auto-retry countdown
  useEffect(() => {
    if (paused) return
    if (seconds <= 0) {
      retry()
      return
    }
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds, paused])

  const copyId = async () => {
    await navigator.clipboard.writeText(errorId)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="relative isolate flex min-h-screen items-center overflow-hidden bg-background px-6 py-16">
      <Button
        variant="outline"
        size="icon"
        aria-label="Toggle theme"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        className="absolute right-6 top-6 rounded-full"
      >
        {mounted && resolvedTheme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </Button>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Left: content */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Badge variant="outline" className="gap-2 rounded-full px-3 py-1">
            <span className="size-2 rounded-full bg-destructive" />
            Error 500
          </Badge>

          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            Something broke on our end
          </h1>
          <p className="mt-4 max-w-md text-muted-foreground">
            Our team has been notified. We&apos;ll retry automatically, or you can try again now.
          </p>

          {/* Error ID */}
          <button
            onClick={copyId}
            className="mt-6 flex items-center gap-2 rounded-lg border bg-muted/50 px-3 py-1.5 font-mono text-xs text-muted-foreground transition hover:bg-muted"
          >
            {errorId}
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          </button>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" onClick={retry} className="rounded-xl">
              <RotateCw className="mr-1.5 size-4" />
              Retry now
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-xl">
              <Link href="/">
                <Home className="mr-1.5 size-4" />
                Back to home
              </Link>
            </Button>
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            Still stuck?{" "}
            <Link href="/support" className="font-medium text-foreground underline underline-offset-4">
              Contact support
            </Link>{" "}
            and share the error ID.
          </p>
        </motion.div>

        {/* Right: status card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="relative isolate overflow-hidden rounded-3xl border bg-card p-6 sm:p-8"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18]
                       [background-image:radial-gradient(var(--muted-foreground)_1px,transparent_1px)]
                       [background-size:14px_14px]
                       [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
          />

          <div className="flex items-baseline justify-between">
            <h2 className="text-lg font-semibold">System status</h2>
            <span className="text-7xl font-black leading-none tracking-tighter text-muted-foreground/30">
              500
            </span>
          </div>

          <ul className="mt-6 divide-y rounded-xl border bg-background/60">
            {systems.map(({ name, status, icon: Icon }) => (
              <li key={name} className="flex items-center gap-3 px-4 py-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                  <Icon className="size-4" />
                </div>
                <span className="flex-1 text-sm font-medium">{name}</span>
                <span className="flex items-center gap-2 text-xs capitalize text-muted-foreground">
                  <span className={`size-2 rounded-full ${dot[status]}`} />
                  {status}
                </span>
              </li>
            ))}
          </ul>

          {/* Auto retry */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {paused ? "Auto-retry paused" : `Retrying in ${seconds}s`}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Resume auto-retry" : "Pause auto-retry"}
              >
                {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
              </Button>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-1000 ease-linear"
                style={{ width: `${(seconds / RETRY_SECONDS) * 100}%` }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}