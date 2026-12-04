"use client"

import { useState } from "react"
import { Check, Crown, Gift, Sparkles, Zap } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type Billing = "monthly" | "yearly"

type Plan = {
  name: string
  description: string
  monthly: number
  yearly: number // per-month price when billed yearly
  icon: LucideIcon
  cta: string
  popular?: boolean
  pattern: string
  features: string[]
}

// Each pattern is theme-aware (uses CSS variables) and fades out toward the bottom
const FADE = "[mask-image:linear-gradient(to_bottom,black,transparent_65%)]"

const patterns = {
  dots: `opacity-[0.22] ${FADE} [background-image:radial-gradient(var(--muted-foreground)_1px,transparent_1px)] [background-size:14px_14px]`,
  grid: `opacity-70 ${FADE} [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:24px_24px]`,
  diagonal: `opacity-[0.14] ${FADE} [background-image:repeating-linear-gradient(45deg,var(--primary)_0,var(--primary)_1px,transparent_1px,transparent_10px)]`,
  bigDots: `opacity-[0.2] ${FADE} [background-image:radial-gradient(var(--muted-foreground)_1.5px,transparent_1.5px)] [background-size:20px_20px]`,
}

const plans: Plan[] = [
  {
    name: "Free",
    description: "Try us out for a quick project or two",
    monthly: 0,
    yearly: 0,
    icon: Gift,
    cta: "Get started free",
    pattern: patterns.dots,
    features: ["1 active project", "3 MB upload limit", "5,000 visitors /mo"],
  },
  {
    name: "Tiny",
    description: "Perfect for a professional link",
    monthly: 5,
    yearly: 4,
    icon: Zap,
    cta: "Choose Tiny",
    pattern: patterns.grid,
    features: [
      "1 active project",
      "25 MB upload limit",
      "10,000 visitors /mo",
      "QR codes",
      "Built-in analytics",
    ],
  },
  {
    name: "Solo",
    description: "Great for individuals & small projects",
    monthly: 13,
    yearly: 10,
    icon: Sparkles,
    cta: "Choose Solo",
    popular: true,
    pattern: patterns.diagonal,
    features: [
      "5 active projects",
      "75 MB upload limit",
      "100,000 visitors /mo",
      "Custom domains",
      "Password protection",
    ],
  },
  {
    name: "Pro",
    description: "For freelancers & agencies",
    monthly: 31,
    yearly: 25,
    icon: Crown,
    cta: "Choose Pro",
    pattern: patterns.bigDots,
    features: [
      "Unlimited projects",
      "10 GB upload",
      "500,000 visitors /mo",
      "Capture emails",
      "Team members",
    ],
  },
]

export default function PricingPage() {
  const [billing, setBilling] = useState<Billing>("yearly")

  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      {/* Header */}
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Upgrade for more
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Link your custom domain, track visits, edit content and unlock premium features.
        </p>

        {/* Billing toggle */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <ToggleGroup
            type="single"
            value={billing}
            onValueChange={(v) => v && setBilling(v as Billing)}
            className="rounded-full border bg-muted/50 p-1"
          >
            <ToggleGroupItem
              value="monthly"
              className="rounded-full px-5 data-[state=on]:bg-background data-[state=on]:shadow-sm"
            >
              Monthly
            </ToggleGroupItem>
            <ToggleGroupItem
              value="yearly"
              className="rounded-full px-5 data-[state=on]:bg-background data-[state=on]:shadow-sm"
            >
              Yearly
            </ToggleGroupItem>
          </ToggleGroup>

          <Badge variant="secondary" className="rounded-full">
            Save 20%
          </Badge>
        </div>
      </div>

      {/* Pricing grid */}
      <div className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => {
          const Icon = plan.icon
          const price = billing === "yearly" ? plan.yearly : plan.monthly

          return (
            <Card
              key={plan.name}
              className={cn(
                "relative isolate gap-0 rounded-2xl p-6 shadow-none transition-all duration-200 hover:-translate-y-1 hover:shadow-lg",
                plan.popular &&
                  "border-primary ring-2 ring-primary shadow-xl xl:-translate-y-3 xl:hover:-translate-y-4"
              )}
            >
              {/* Pattern layer. Own clipping wrapper so the "Most popular" badge isn't cut off */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-2xl"
              >
                <div className={cn("absolute inset-0", plan.pattern)} />
              </div>

              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 shadow-md">
                  Most popular
                </Badge>
              )}

              <CardContent className="flex h-full flex-col p-0">
                {/* Title */}
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex size-10 items-center justify-center rounded-xl",
                      plan.popular
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground"
                    )}
                  >
                    <Icon className="size-5" />
                  </div>
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                </div>

                <p className="mt-4 min-h-10 text-sm text-muted-foreground">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mt-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold tracking-tight tabular-nums">
                      ${price}
                    </span>
                    <span className="text-sm text-muted-foreground">/mo</span>
                  </div>
                  <p className="mt-1 h-5 text-xs text-muted-foreground">
                    {plan.monthly === 0
                      ? "Free forever"
                      : billing === "yearly"
                        ? `Billed $${plan.yearly * 12} yearly`
                        : "Billed monthly"}
                  </p>
                </div>

                <Button
                  size="lg"
                  variant={plan.popular ? "default" : "outline"}
                  className="mt-6 w-full rounded-xl"
                >
                  {plan.cta}
                </Button>

                {/* Features */}
                <div className="mt-6 border-t pt-6">
                  <ul className="space-y-3 text-sm">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <span
                          className={cn(
                            "flex size-5 shrink-0 items-center justify-center rounded-full",
                            plan.popular
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-foreground"
                          )}
                        >
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}