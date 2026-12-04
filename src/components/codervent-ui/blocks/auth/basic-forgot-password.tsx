"use client"

import Link from "next/link"
import { ArrowLeft, GalleryVerticalEnd } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function BasicForgotPasswordPage() {
  return (
    <div
      className="relative flex min-h-svh flex-col bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1573164574511-73c773193279?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')" }}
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
          New here?{" "}
          <Link href="/auth/basic/register" className="font-medium text-foreground underline underline-offset-4 hover:text-primary">
            Create an account
          </Link>
        </p>
      </header>

      {/* Centered card */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-8">
        <div className="w-full sm:w-[400px] rounded-xl p-6 shadow-2xl sm:p-8 border border-6 border-border bg-background">
          <div className="mb-5 text-center">
            <h1 className="text-xl font-semibold tracking-tight">Forgot your password?</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Enter your email and we&apos;ll send you a link to reset it.
            </p>
          </div>
          <form className="grid gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="email" className="text-sm font-medium mb-0.5">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@work.com"
                autoComplete="email"
                className="h-9 px-3 bg-background"
                required
              />
            </div>

            <Button type="submit" className="h-9 w-full">
              Send reset link
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">Or</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <Button asChild variant="outline" className="h-9 w-full">
            <Link href="/auth/basic/login">
              <ArrowLeft className="size-4" />
              Back to sign in
            </Link>
          </Button>

          <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">
            By continuing, you agree to our{" "}
            <Link href="#" className="underline underline-offset-2 hover:text-foreground">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="#" className="underline underline-offset-2 hover:text-foreground">
              Privacy Policy
            </Link>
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