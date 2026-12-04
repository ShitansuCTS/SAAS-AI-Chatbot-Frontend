"use client"

import Link from "next/link"
import { ArrowLeft, GalleryVerticalEnd, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"

export function BasicVerifyEmailPage() {
  return (
    <div
      className="relative flex min-h-svh flex-col bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1758518729685-f88df7890776?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')" }}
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
        <div className="w-full sm:w-[420px] rounded-xl p-6 shadow-2xl sm:p-8 border border-6 border-border bg-background">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Mail className="size-6" />
            </div>
            <h1 className="text-xl font-semibold tracking-tight">Check your email</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              We&apos;ve sent a verification link to{" "}
              <span className="font-medium text-foreground">you@work.com</span>. Click the link in the email to verify
              your account.
            </p>
          </div>

          <div className="grid gap-2.5">
            <Button type="button" className="h-9 w-full">
              Resend verification email
            </Button>

            <Button asChild variant="outline" className="h-9 w-full">
              <Link href="/auth/basic/login">
                <ArrowLeft className="size-4" />
                Back to sign in
              </Link>
            </Button>
          </div>

          <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">
            Didn&apos;t get the email? Check your spam folder or make sure the address is correct. By continuing, you
            agree to our{" "}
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