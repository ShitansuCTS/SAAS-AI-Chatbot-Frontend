"use client"

import Link from "next/link"
import { useState, type FormEvent } from "react"
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Sparkles,
} from "lucide-react"
import { FaSlack } from "react-icons/fa6"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const TESTIMONIALS = [
  {
    name: "Priya Nair",
    role: "Founder, Loopwork",
    avatar: "https://i.pravatar.cc/64?img=47",
  },
  {
    name: "Dev Osei",
    role: "CTO, Ferrycode",
    avatar: "https://i.pravatar.cc/64?img=13",
  },
  {
    name: "Maya Chen",
    role: "Design Lead, Northwind",
    avatar: "https://i.pravatar.cc/64?img=32",
  },
]

export function CoverResetPassword() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
  }

  return (
    <div className="min-h-screen w-full bg-background text-foreground lg:grid lg:grid-cols-2">
      <section className="relative hidden min-h-screen overflow-hidden border-r bg-muted/20 dark:border-white/10 dark:bg-neutral-950 lg:flex">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1700241956197-15cd58ce75a3?q=80&w=1161&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-15 dark:opacity-50"
          />

          <div className="absolute inset-0 bg-background/10 dark:hidden" />
          <div className="absolute inset-0 hidden bg-black/60 dark:block" />

          <div
            className="absolute inset-0 opacity-60 dark:hidden"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),linear-gradient(90deg,rgba(0,0,0,0.04) 1px,transparent 1px)",
              backgroundSize: "32px 32px",
              maskImage:
                "radial-gradient(ellipse 80% 75% at 45% 45%,black 20%,transparent 90%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 80% 75% at 45% 45%,black 20%,transparent 90%)",
            }}
          />

          <div
            className="absolute inset-0 hidden opacity-60 dark:block"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.05) 1px,transparent 1px)",
              backgroundSize: "32px 32px",
              maskImage:
                "radial-gradient(ellipse 80% 75% at 45% 45%,black 20%,transparent 90%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 80% 75% at 45% 45%,black 20%,transparent 90%)",
            }}
          />

          <div
            className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl dark:hidden"
            style={{
              background:
                "radial-gradient(circle,rgba(0,0,0,0.045),transparent 70%)",
            }}
          />

          <div
            className="absolute left-1/2 top-1/2 hidden h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl dark:block"
            style={{
              background:
                "radial-gradient(circle,rgba(255,255,255,0.06),transparent 70%)",
            }}
          />

          <div
            className="absolute inset-0 dark:hidden"
            style={{
              background:
                "linear-gradient(to top,rgba(255,255,255,0.6),transparent 40%)",
            }}
          />

          <div
            className="absolute inset-0 hidden dark:block"
            style={{
              background:
                "linear-gradient(to top,rgba(0,0,0,0.5),transparent 40%)",
            }}
          />
        </div>

        <Link
          href="https://codervent.com"
          className="absolute left-8 top-8 z-20 inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/70 px-3 py-1.5 text-sm text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-background dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15 xl:left-12 xl:top-12"
        >
          <ArrowLeft className="size-4" />
          Back to codervent.com
        </Link>

        <div className="relative z-10 flex w-full flex-col items-end justify-center gap-10 p-10 text-right xl:p-12">
          <div className="w-full max-w-xl">
            <div className="flex items-center justify-end gap-2">
              <span className="text-lg font-bold tracking-tight text-foreground">
                slack
              </span>
              <FaSlack className="size-5 text-foreground" />
            </div>

            <p className="mt-4 text-lg leading-relaxed text-foreground">
              Secure by default and simple to use. Our team adopted Codervent
              without a single onboarding headache.
            </p>

            <Button
              variant="outline"
              className="mt-5 h-9 rounded-full border-white/20 bg-white px-4 text-sm text-neutral-900 hover:bg-white/90 dark:text-white"
              asChild
            >
              <Link href="#" className="ml-auto">
                Read more
              </Link>
            </Button>

            <div className="mt-6 flex items-center justify-end gap-4 text-sm text-muted-foreground">
              <span>
                <span className="font-semibold text-foreground">10k+</span>{" "}
                teams
              </span>
              <span className="h-1 w-1 rounded-full bg-foreground/30" />
              <span>
                <span className="font-semibold text-foreground">4.9/5</span>{" "}
                rating
              </span>
              <span className="h-1 w-1 rounded-full bg-foreground/30" />
              <span>
                <span className="font-semibold text-foreground">99.9%</span>{" "}
                uptime
              </span>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.name}
                  className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/60 px-4 py-3 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10"
                >
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="size-9 rounded-full object-cover ring-1 ring-border/60 dark:ring-white/20"
                  />

                  <div className="text-left">
                    <p className="text-sm font-medium text-foreground">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <p className="mb-5 text-sm font-medium text-muted-foreground">
                Trusted by leading teams
              </p>

              <div className="flex flex-wrap items-center justify-end gap-x-8 gap-y-4 opacity-80 dark:opacity-100">
                {[
                  ["google.svg", "Google", "h-6"],
                  ["slack.svg", "Slack", "h-5"],
                  ["openai.svg", "OpenAI", "h-5"],
                  ["claude.svg", "Claude", "h-5"],
                ].map(([logo, name, height]) => (
                  <img
                    key={name}
                    src={`https://store.codervent.com/logos/${logo}`}
                    alt={name}
                    className={`${height} w-auto object-contain grayscale dark:brightness-0 dark:invert`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="flex min-h-screen flex-col">
        <div className="flex flex-1 items-center justify-center px-6 py-8 sm:px-10">
          <div className="w-full max-w-sm">
            <div className="mb-4 flex flex-col items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground text-background">
                <Sparkles className="size-5" />
              </div>
            </div>

            <div className="mb-6 text-center">
              <h1 className="text-xl font-semibold tracking-tight">
                Reset your password
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Choose a new password to secure your Codervent account.
              </p>
            </div>

            <form className="space-y-4" onSubmit={onSubmit}>
              <div className="space-y-1.5">
                <Label htmlFor="new-password">New password</Label>

                <div className="relative">
                  <Input
                    id="new-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    className="h-9 px-3 pr-9"
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="confirm-password">Confirm new password</Label>

                <div className="relative">
                  <Input
                    id="confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter new password"
                    className="h-9 px-3 pr-9"
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-muted-foreground">
                Use at least 8 characters with a mix of letters, numbers and
                symbols.
              </p>

              <Button
                type="submit"
                className="h-9 w-full"
                disabled={loading}
              >
                {loading ? "Resetting password…" : "Reset password"}
                {loading ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <ArrowRight className="size-4" />
                )}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              <Link
                href="/auth/cover/login"
                className="inline-flex items-center gap-1.5 font-medium text-foreground hover:underline"
              >
                <ArrowLeft className="size-4" />
                Back to sign in
              </Link>
            </p>

            <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
              By continuing, you agree to Codervent&apos;s{" "}
              <Link
                href="#"
                className="underline underline-offset-2 hover:text-foreground"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="#"
                className="underline underline-offset-2 hover:text-foreground"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}