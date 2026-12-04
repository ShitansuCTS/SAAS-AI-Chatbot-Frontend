"use client"

import { useMemo, useState } from "react"
import {
  HelpCircle,
  LayoutGrid,
  LifeBuoy,
  Mail,
  RotateCcw,
  ScrollText,
  Search,
  ShoppingCart,
  X,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

/* ---------- data ---------- */

type CategoryKey = "purchasing" | "refunds" | "support" | "licensing" | "general"

const categories: { key: CategoryKey; label: string; icon: LucideIcon }[] = [
  { key: "purchasing", label: "Purchasing", icon: ShoppingCart },
  { key: "refunds", label: "Refunds", icon: RotateCcw },
  { key: "support", label: "Quality & Support", icon: LifeBuoy },
  { key: "licensing", label: "Licensing", icon: ScrollText },
  { key: "general", label: "General", icon: HelpCircle },
]

// Use **text** for bold
const faqs: { category: CategoryKey; q: string; a: string }[] = [
  {
    category: "purchasing",
    q: "How do I purchase a template?",
    a: "Browse our collection, select your desired template, and click “Buy Now.” You’ll be redirected to our secure checkout page to complete the payment.",
  },
  {
    category: "purchasing",
    q: "What payment methods do you accept?",
    a: "We accept major credit/debit cards, PayPal, and other secure online payment options depending on your region.",
  },
  {
    category: "purchasing",
    q: "Will I receive updates after purchase?",
    a: "Yes, once you purchase a template, you’ll receive free updates whenever improvements or fixes are released.",
  },
  {
    category: "refunds",
    q: "Do you offer refunds?",
    a: "Yes. We provide a **7-day refund policy** if you face technical issues that cannot be resolved by our support team.",
  },
  {
    category: "refunds",
    q: "When am I not eligible for a refund?",
    a: "Refunds are not available for change of mind, third-party incompatibility, or issues caused by your environment.",
  },
  {
    category: "refunds",
    q: "How do I request a refund?",
    a: "Contact our support team with your order details. If the issue cannot be fixed, we’ll process your refund.",
  },
  {
    category: "support",
    q: "Are templates tested?",
    a: "Yes, all templates are thoroughly tested for responsiveness, cross-browser compatibility, and clean code standards.",
  },
  {
    category: "support",
    q: "Do you provide support?",
    a: "Yes, we provide **6 months of free support** with every purchase.",
  },
  {
    category: "support",
    q: "Can I customize the templates?",
    a: "Absolutely! Our templates are built with clean, developer-friendly code and include documentation.",
  },
  {
    category: "licensing",
    q: "Can I use one template for multiple projects?",
    a: "Our standard license allows one template per project/client. Additional projects require additional licenses.",
  },
  {
    category: "licensing",
    q: "Do I need to give credit?",
    a: "No credit is required for premium templates. Attribution is appreciated for free versions.",
  },
  {
    category: "general",
    q: "Do you offer discounts?",
    a: "Yes, we offer bundle packs and special discounts. Check our Everything Bundle for maximum value.",
  },
  {
    category: "general",
    q: "Can I resell templates?",
    a: "No. Redistribution or reselling is strictly prohibited. Templates are for your own or client projects only.",
  },
]

const categoryLabel = Object.fromEntries(categories.map((c) => [c.key, c.label])) as Record<CategoryKey, string>

/* ---------- helpers ---------- */

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-medium text-foreground">
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </>
  )
}

/* ---------- page ---------- */

export default function FAQPage() {
  const [query, setQuery] = useState("")
  const [active, setActive] = useState<CategoryKey | "all">("all")

  const counts = useMemo(() => {
    const map = { all: faqs.length } as Record<CategoryKey | "all", number>
    categories.forEach((c) => (map[c.key] = faqs.filter((f) => f.category === c.key).length))
    return map
  }, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return faqs.filter(
      (f) =>
        (active === "all" || f.category === active) &&
        (!q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q))
    )
  }, [query, active])

  const reset = () => {
    setQuery("")
    setActive("all")
  }

  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="relative isolate text-center">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-10 -z-10 h-64
                       opacity-70
                       [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)]
                       [background-size:32px_32px]
                       [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
          />
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border bg-card shadow-sm">
            <HelpCircle className="size-6" />
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            Frequently asked questions
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Everything you need to know about purchasing, licensing, and support.
          </p>

          {/* Search */}
          <div className="relative mx-auto mt-8 max-w-lg">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              aria-label="Search questions"
              className="h-12 rounded-xl bg-background/80 pl-11 pr-10 shadow-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category chips */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {[{ key: "all" as const, label: "All", icon: LayoutGrid }, ...categories].map(
            ({ key, label, icon: Icon }) => {
              const isActive = active === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActive(key)}
                  aria-pressed={isActive}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Icon className="size-4" />
                  {label}
                  <span
                    className={cn(
                      "rounded-full px-1.5 text-xs tabular-nums",
                      isActive ? "bg-primary-foreground/20" : "bg-muted"
                    )}
                  >
                    {counts[key]}
                  </span>
                </button>
              )
            }
          )}
        </div>

        {/* Results */}
        <div className="mt-10">
          {results.length > 0 ? (
            <>
              <p className="mb-4 text-sm tabular-nums text-muted-foreground" aria-live="polite">
                {results.length} {results.length === 1 ? "question" : "questions"}
              </p>

              <Accordion type="single" collapsible className="space-y-3">
                {results.map((f) => (
                  <AccordionItem
                    key={f.q}
                    value={f.q}
                    className="rounded-xl border px-5 transition-colors last:border-b data-[state=open]:bg-muted/30"
                  >
                    <AccordionTrigger className="py-4 text-left hover:no-underline">
                      <div className="space-y-1">
                        {active === "all" && (
                          <span className="block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            {categoryLabel[f.category]}
                          </span>
                        )}
                        <span className="block text-base font-semibold">{f.q}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                      <Rich text={f.a} />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </>
          ) : (
            <div className="rounded-2xl border border-dashed p-10 text-center">
              <div className="mx-auto flex size-10 items-center justify-center rounded-xl bg-muted">
                <Search className="size-5 text-muted-foreground" />
              </div>
              <h2 className="mt-4 font-semibold">No questions found</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Try a different keyword or category.
              </p>
              <Button variant="outline" size="sm" className="mt-4" onClick={reset}>
                Clear filters
              </Button>
            </div>
          )}
        </div>

        {/* Contact CTA */}
        <div className="relative isolate mt-16 overflow-hidden rounded-3xl border bg-card p-8 text-center sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.2]
                       [background-image:radial-gradient(var(--muted-foreground)_1px,transparent_1px)]
                       [background-size:14px_14px]
                       [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          />
          <h2 className="text-2xl font-semibold tracking-tight">Still have questions?</h2>
          <p className="mx-auto mt-2 max-w-md text-muted-foreground">
            Can’t find what you’re looking for? Our team replies to every message.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-xl">
              <a href="/support">
                <Mail className="mr-2 size-4" />
                Contact support
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-xl">
              <a href="/docs">Read the docs</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}