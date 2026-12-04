"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useTheme } from "next-themes"
import { ArrowRight, Bell, Check, Gift, Moon, Rocket, Sun } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

// Set your real dates here
const START_DATE = new Date("2026-09-01T00:00:00")
const LAUNCH_DATE = new Date("2026-12-01T00:00:00")

const UNITS = ["days", "hours", "minutes", "seconds"] as const
type Unit = (typeof UNITS)[number]
type TimeLeft = Record<Unit, number>

const ZERO: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 }

function getTimeLeft(): TimeLeft {
  const distance = Math.max(LAUNCH_DATE.getTime() - Date.now(), 0)
  return {
    days: Math.floor(distance / 86_400_000),
    hours: Math.floor((distance % 86_400_000) / 3_600_000),
    minutes: Math.floor((distance % 3_600_000) / 60_000),
    seconds: Math.floor((distance % 60_000) / 1000),
  }
}

function getProgress(): number {
  const total = LAUNCH_DATE.getTime() - START_DATE.getTime()
  const done = Date.now() - START_DATE.getTime()
  return Math.min(Math.max(done / total, 0), 1) * 100
}

const perks = [
  { icon: Rocket, title: "Early access", desc: "Get in before the public launch" },
  { icon: Gift, title: "Launch discount", desc: "Exclusive pricing for subscribers" },
  { icon: Bell, title: "First to know", desc: "One email the moment we go live" },
]

export default function ComingSoon() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(ZERO)
  const [progress, setProgress] = useState(0)
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const tick = () => {
      setTimeLeft(getTimeLeft())
      setProgress(getProgress())
    }
    setMounted(true)
    tick()
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [])

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    // TODO: send `email` to your API / newsletter provider
    setSubmitted(true)
    setEmail("")
  }

  return (
    <div className="relative isolate flex min-h-screen items-center overflow-hidden bg-background px-6 py-16">
      {/* Grid pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60
                   [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)]
                   [background-size:44px_44px]
                   [mask-image:radial-gradient(ellipse_at_70%_50%,black,transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/2 -z-10 h-[420px] w-[520px] -translate-y-1/2 rounded-full bg-primary/15 blur-[120px]"
      />

      {/* Theme toggle */}
      <Button
        variant="outline"
        size="icon"
        aria-label="Toggle theme"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        className="absolute right-6 top-6 rounded-full bg-background/60 supports-[backdrop-filter]:backdrop-blur-md"
      >
        {mounted && resolvedTheme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </Button>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Left: pitch + form */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Badge variant="outline" className="gap-2 rounded-full bg-background/60 px-3 py-1">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            Launching soon
          </Badge>

          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Something great
            <span className="block text-muted-foreground">is on its way.</span>
          </h1>

          <p className="mt-5 max-w-md text-balance text-muted-foreground">
            We&apos;re putting the finishing touches on something exceptional. Join the list and
            be the first to get in.
          </p>

          {/* Email form */}
          <div className="mt-8 max-w-md">
            {submitted ? (
              <div className="flex items-center gap-2 rounded-xl border bg-card px-4 py-3 text-sm">
                <span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                You&apos;re on the list. We&apos;ll be in touch.
              </div>
            ) : (
              <form
                onSubmit={handleNotify}
                className="flex items-center gap-2 rounded-2xl border bg-background/60 p-1.5 shadow-sm supports-[backdrop-filter]:backdrop-blur-md"
              >
                <Input
                  type="email"
                  required
                  placeholder="Enter your email"
                  aria-label="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10 border-0 bg-transparent shadow-none focus-visible:ring-0"
                />
                <Button type="submit" className="h-10 shrink-0 rounded-xl px-5">
                  Notify me
                  <ArrowRight className="ml-1.5 size-4" />
                </Button>
              </form>
            )}
            <p className="mt-3 text-xs text-muted-foreground">No spam. Unsubscribe anytime.</p>
          </div>

          {/* Perks */}
          <ul className="mt-10 grid max-w-xl gap-4 sm:grid-cols-3">
            {perks.map(({ icon: Icon, title, desc }) => (
              <li key={title} className="flex flex-col gap-2">
                <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                  <Icon className="size-4" />
                </div>
                <p className="text-sm font-medium">{title}</p>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right: countdown card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="relative isolate overflow-hidden rounded-3xl border bg-card p-6 shadow-sm sm:p-8"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18]
                       [background-image:radial-gradient(var(--muted-foreground)_1px,transparent_1px)]
                       [background-size:14px_14px]
                       [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
          />

          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Launch countdown</h2>
            <span className="text-xs text-muted-foreground">
              {LAUNCH_DATE.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </span>
          </div>

          {/* Digits */}
          <div className="mt-6 grid grid-cols-4 divide-x rounded-2xl border bg-background/60">
            {UNITS.map((unit) => (
              <div key={unit} className="px-2 py-6 text-center">
                <div className="text-4xl font-bold tabular-nums tracking-tight sm:text-5xl">
                  {String(timeLeft[unit]).padStart(2, "0")}
                </div>
                <div className="mt-2 text-[10px] font-medium uppercase tracking-widest text-muted-foreground sm:text-xs">
                  {unit}
                </div>
              </div>
            ))}
          </div>

          {/* Progress */}
          <div className="mt-8">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Build progress</span>
              <span className="font-medium tabular-nums">{Math.round(progress)}%</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-1000 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}