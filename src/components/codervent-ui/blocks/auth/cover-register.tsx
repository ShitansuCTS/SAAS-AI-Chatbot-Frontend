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
import { FaGithub, FaSlack, FaXTwitter } from "react-icons/fa6"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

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

export function CoverRegister() {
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
            src="https://images.unsplash.com/photo-1560264280-88b68371db39?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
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

        <div className="relative z-10 flex w-full flex-col items-end justify-center gap-10 p-12 text-right xl:p-16">
          <div className="w-full max-w-xl">
            <div className="flex items-center justify-end gap-2">
              <span className="text-lg font-bold tracking-tight text-foreground">
                slack
              </span>
              <FaSlack className="size-5 text-foreground" />
            </div>

            <p className="mt-4 text-lg leading-relaxed text-foreground">
              Setting up took an afternoon, not a sprint. Our designers and
              developers finally work from the same page.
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

            <div className="mt-8 flex items-center justify-end gap-4 text-sm text-muted-foreground">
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

            <div className="mt-8 flex flex-wrap justify-end gap-3">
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

            <div className="mt-16">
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
        <div className="flex flex-1 items-center justify-center px-6 py-12 sm:px-10">
          <div className="w-full max-w-sm">
            <div className="mb-6 flex flex-col items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground text-background">
                <Sparkles className="size-5" />
              </div>
            </div>

            <div className="mb-8 text-center">
              <h1 className="text-xl font-semibold tracking-tight">
                Create your account
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Start building with Codervent in just a few minutes.
              </p>
            </div>

            <form className="space-y-5" onSubmit={onSubmit}>
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  className="h-9 px-3"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="h-9 px-3"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>

                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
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

              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm password</Label>

                <div className="relative">
                  <Input
                    id="confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter your password"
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

              <div className="flex items-start gap-2">
                <Checkbox id="terms" className="mt-0.5" required />
                <Label
                  htmlFor="terms"
                  className="text-sm font-normal leading-relaxed text-muted-foreground"
                >
                  I agree to the{" "}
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
                </Label>
              </div>

              <Button
                type="submit"
                className="h-9 w-full"
                disabled={loading}
              >
                {loading ? "Creating account…" : "Create account"}
                {loading ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <ArrowRight className="size-4" />
                )}
              </Button>
            </form>

            <div className="my-7 flex items-center gap-3">
              <Separator className="flex-1" />
              <span className="text-xs text-muted-foreground">
                Or sign up with
              </span>
              <Separator className="flex-1" />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Button
                type="button"
                variant="outline"
                className="h-9"
                aria-label="Sign up with GitHub"
              >
                <FaGithub className="size-4.5" />
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-9"
                aria-label="Sign up with Google"
              >
                <GoogleIcon />
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-9"
                aria-label="Sign up with Twitter"
              >
                <FaXTwitter className="size-4.5" />
              </Button>
            </div>

            <p className="mt-8 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/auth/cover/login"
                className="font-medium text-foreground hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg className="size-4.5" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09a5.99 5.99 0 0 1 0-3.83V7.42H2.18a11 11 0 0 0 0 9.51l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.42l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}