"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { useTheme } from "next-themes"
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CreditCard,
  LayoutDashboard,
  LifeBuoy,
  Moon,
  Search,
  Sun,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const suggestions = [
  { label: "Dashboard", desc: "Back to your overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Documentation", desc: "Guides and API reference", href: "/docs", icon: BookOpen },
  { label: "Pricing", desc: "Plans and billing", href: "/pricing", icon: CreditCard },
  { label: "Support", desc: "Talk to our team", href: "/support", icon: LifeBuoy },
]

export default function Error404() {
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [query, setQuery] = useState("")

  useEffect(() => setMounted(true), [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    router.push(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <div className="relative isolate flex min-h-screen items-center overflow-hidden bg-background px-6 py-16">
      {/* Theme toggle */}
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
            <span className="size-2 rounded-full bg-primary" />
            Error 404
          </Badge>

          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            We can&apos;t find that page
          </h1>
          <p className="mt-4 max-w-md text-muted-foreground">
            The page may have moved or never existed. Search for what you need or jump to one of these.
          </p>

          {/* Search */}
          <form onSubmit={handleSearch} className="relative mt-8 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the site..."
              aria-label="Search"
              className="h-12 rounded-xl pl-10 pr-24"
            />
            <Button type="submit" size="sm" className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg">
              Search
            </Button>
          </form>

          {/* Suggested links */}
          <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-2">
            {suggestions.map(({ label, desc, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-center gap-3 rounded-xl border bg-card p-3 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                  <Icon className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{label}</p>
                  <p className="truncate text-xs text-muted-foreground">{desc}</p>
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:text-foreground" />
              </Link>
            ))}
          </div>

          <Button variant="ghost" onClick={() => router.back()} className="mt-6 -ml-3">
            <ArrowLeft className="mr-1.5 size-4" />
            Go back
          </Button>
        </motion.div>

        {/* Right: hatched number card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="relative isolate hidden aspect-square items-center justify-center overflow-hidden rounded-3xl border bg-card lg:flex"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 opacity-60
                       [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)]
                       [background-size:32px_32px]
                       [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]"
          />
          <div aria-hidden className="absolute size-64 rounded-full bg-primary/15 blur-[90px]" />
          <span
            className="bg-clip-text text-[220px] font-black leading-none tracking-tighter text-transparent
                       [-webkit-text-stroke:2px_var(--primary)]
                       [background-image:repeating-linear-gradient(-45deg,var(--primary)_0,var(--primary)_2px,transparent_2px,transparent_9px)]"
          >
            404
          </span>
        </motion.div>
      </div>
    </div>
  )
}