"use client"

import type { ComponentType } from "react"
import {
  ChevronDown,
  Cog,
  CreditCard,
  HelpCircle,
  ArrowOutRightSquareHalf,
  Package,
  User,
  Crown,
} from "@boxicons/react"

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

type MenuLink = {
  icon: ComponentType<{ className?: string }>
  label: string
  badge?: string
}

const mainLinks: MenuLink[] = [
  { icon: User, label: "My profile" },
  { icon: Package, label: "Orders", badge: "12" },
  { icon: Cog, label: "Store settings" },
  { icon: CreditCard, label: "Billing & plan" },
]

const AVATAR_SRC = "https://untitledui.com/images/avatars/bec-ferguson"

const ITEM_CLASS =
  "h-8.5 cursor-pointer gap-3 rounded-lg px-2.5 text-sm [&_svg]:size-5!"

function MenuRow({ icon: Icon, label, badge }: MenuLink) {
  return (
    <DropdownMenuItem className={ITEM_CLASS}>
      <Icon className="text-muted-foreground" />
      <span className="flex-1">{label}</span>
      {badge && (
        <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] leading-none font-semibold text-primary-foreground tabular-nums">
          {badge}
        </span>
      )}
    </DropdownMenuItem>
  )
}

export function UserDropdown() {
  return (
    <DropdownMenu>
      {/* Trigger */}
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="group ml-3 flex h-16 cursor-pointer items-center gap-3 border-r border-l px-3 outline-none transition-colors hover:bg-muted/50 focus-visible:bg-muted/50 data-[state=open]:bg-muted/50"
        >
          <Avatar className="h-10 w-10">
            <AvatarImage src={AVATAR_SRC} alt="Alex Martin" />
            <AvatarFallback>AM</AvatarFallback>
          </Avatar>

          <div className="hidden flex-col gap-0.5 text-left md:flex">
            <p className="text-sm leading-none font-medium">Alex Martin</p>
            <p className="text-xs text-muted-foreground">Store Manager</p>
          </div>

          <ChevronDown className="hidden size-4 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180 md:block" />
        </button>
      </DropdownMenuTrigger>

      {/* Content */}
      <DropdownMenuContent
        align="end"
        className="w-64 overflow-hidden rounded-2xl p-0 shadow-xl"
      >
        
{/* Profile Header (light + dark) */}
<div className="relative overflow-hidden border-b bg-gradient-to-br from-blue-500/10 via-background to-cyan-500/10 p-4 text-foreground">
  {/* Subtle dot pattern (uses the text color, so it works in both modes) */}
  <div
    aria-hidden
    className="pointer-events-none absolute inset-0 text-foreground opacity-[0.12]"
    style={{
      backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
      backgroundSize: "16px 16px",
      maskImage: "linear-gradient(to bottom left, black, transparent 85%)",
      WebkitMaskImage: "linear-gradient(to bottom left, black, transparent 85%)",
    }}
  />

  {/* Decorative circles */}
  <div
    aria-hidden
    className="pointer-events-none absolute -right-8 -top-10 size-32 rounded-full border border-foreground/10"
  />
  <div
    aria-hidden
    className="pointer-events-none absolute -right-3 -top-5 size-20 rounded-full border border-foreground/10"
  />

  {/* User details */}
  <div className="relative flex items-center gap-3">
    <div className="relative shrink-0">
      <Avatar className="size-12 border-2 border-background ring-1 ring-border">
        <AvatarImage src={AVATAR_SRC} alt="Alex Martin" />
        <AvatarFallback className="bg-muted text-foreground">AM</AvatarFallback>
      </Avatar>

      <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-background bg-emerald-500" />
    </div>

    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-center gap-1.5">
        <p className="truncate text-sm font-semibold">Alex Martin</p>

        <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-amber-600 dark:text-amber-400">
          <Crown className="size-3" />
          PRO
        </span>
      </div>

      <p className="mt-1 truncate text-xs text-muted-foreground">
        alex.martin@example.com
      </p>
    </div>
  </div>

  {/* E-commerce Stats */}
  <div className="relative mt-4 grid grid-cols-3 gap-2">
    {[
      { value: "128", label: "Orders" },
      { value: "64", label: "Products" },
      { value: "$8.4k", label: "Revenue" },
    ].map((stat) => (
      <div
        key={stat.label}
        className="rounded-lg border bg-background/60 px-2 py-2.5 text-center backdrop-blur-sm"
      >
        <p className="text-base font-bold leading-none tabular-nums">{stat.value}</p>
        <p className="mt-1.5 text-[11px] text-muted-foreground">{stat.label}</p>
      </div>
    ))}
  </div>
</div>

        <DropdownMenuSeparator className="my-0" />

        {/* Links */}
        <div className="p-2">
          {mainLinks.map((link) => (
            <MenuRow key={link.label} {...link} />
          ))}
        </div>

        <DropdownMenuSeparator className="my-0" />

        {/* Help + Logout */}
        <div className="p-2">
          <MenuRow icon={HelpCircle} label="Help & support" />
          <DropdownMenuItem
            className={cn(
              ITEM_CLASS,
              "text-destructive focus:bg-destructive/10 focus:text-destructive"
            )}
          >
            <ArrowOutRightSquareHalf />
            <span className="flex-1">Log out</span>
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}