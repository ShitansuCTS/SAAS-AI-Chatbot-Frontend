"use client"

import Link from "next/link"
import { useState } from "react"
import { Eye, EyeOff, GalleryVerticalEnd } from "lucide-react"
import { FaGithub, FaXTwitter } from "react-icons/fa6"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function BasicRegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  return (
    <div
      className="relative flex min-h-svh flex-col bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560264280-88b68371db39?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')" }}
    >
      <div className="absolute inset-0 bg-background/60" />

      {/* Header */}
      <header className="relative z-10 flex shrink-0 items-center justify-between px-6 py-4 lg:px-10">
        <Link href="#" className="flex items-center gap-2 text-sm font-semibold">
          <div className="flex size-8 items-center justify-center rounded-lg bg-foreground text-background">
            <GalleryVerticalEnd className="size-4" />
          </div>
          <span className="font-bold">Syndron UI</span>
        </Link>

        <p className="rounded-full border bg-background/80 px-4 py-2 text-sm text-muted-foreground backdrop-blur-sm">
          Already have an account?{" "}
          <Link href="/auth/basic/login" className="font-medium text-foreground underline underline-offset-4 hover:text-primary">
            Sign in
          </Link>
        </p>
      </header>

      {/* Centered card */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-8">
        <div className="w-full sm:w-[480px] rounded-xl p-6 shadow-2xl sm:p-8 border border-6 border-border bg-background">
          <div className="mb-5 text-center">
            <h1 className="text-xl font-semibold tracking-tight">Create your Codervent account</h1>
            <p className="mt-1 text-sm text-muted-foreground">Join thousands of developers and start building today.</p>
          </div>
          <form className="grid gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="name" className="text-sm font-medium mb-0.5">
                Full name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                autoComplete="name"
                className="h-9 px-3 bg-background"
                required
              />
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="email" className="text-sm font-medium mb-0.5">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@work.com"
                autoComplete="username"
                className="h-9 px-3 bg-background"
                required
              />
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="password" className="text-sm font-medium mb-0.5">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  className="h-9 pr-9 px-3 bg-background"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="confirm-password" className="text-sm font-medium mb-0.5">
                Confirm password
              </Label>
              <div className="relative">
                <Input
                  id="confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  className="h-9 pr-9 px-3 bg-background"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                  aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                  aria-pressed={showConfirmPassword}
                >
                  {showConfirmPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Checkbox id="terms" required className="mt-0.5" />
              <Label htmlFor="terms" className="text-xs font-normal leading-relaxed text-muted-foreground">
                I agree to the{" "}
                <Link href="#" className="underline underline-offset-2 hover:text-foreground">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="#" className="underline underline-offset-2 hover:text-foreground">
                  Privacy Policy
                </Link>
              </Label>
            </div>

            <Button type="submit" className="h-9 w-full">
              Create account
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">Or sign up with</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid gap-2.5">
            <Button type="button" variant="outline" className="h-9 w-full">
              <GoogleIcon />
              Continue with Google
            </Button>
            <Button type="button" variant="outline" className="h-9 w-full">
              <FaXTwitter className="size-4.5" />
              Continue with Twitter
            </Button>
            <Button type="button" variant="outline" className="h-9 w-full">
              <FaGithub className="size-4.5" />
              Continue with GitHub
            </Button>
          </div>

          <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">
            By continuing, you agree to our{" "}
            <Link href="#" className="underline underline-offset-2 hover:text-foreground">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="#" className="underline underline-offset-2 hover:text-foreground">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </main>

      {/* Trust strip — full width, pinned to bottom */}
      <footer className="relative z-10 shrink-0 border-t border-border/50 bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 py-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-sm text-foreground/80 shrink-0">
            Join thousands of developers building faster with Codervent
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 opacity-80 grayscale">
            <span className="text-base font-semibold tracking-tight">ANTHROPIC</span>
            <span className="flex items-center gap-1.5 text-base font-semibold">
              <span className="text-foreground">⚡</span>
              supabase
            </span>
            <span className="text-base font-bold">NVIDIA.</span>
            <span className="text-base font-semibold italic">Resend</span>
            <span className="flex items-center gap-1.5 text-base font-medium">
              <span>✦</span>
              OpenAI
            </span>
          </div>
        </div>
      </footer>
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
      <path fill="#FBBC05" d="M5.84 14.09a5.99 5.99 0 0 1 0-3.83V7.42H2.18a11 11 0 0 0 0 9.51l3.66-2.84z" />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.42l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.88z"
      />
    </svg>
  )
}