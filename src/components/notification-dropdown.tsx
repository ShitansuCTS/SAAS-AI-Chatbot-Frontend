"use client"

import { useState } from "react"
import { Bell } from "@boxicons/react"
import {
  AtSign,
  BellOff,
  Check,
  CheckCheck,
  CreditCard,
  LifeBuoy,
  RefreshCw,
  Server,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Star,
  Trash2,
  UserPlus,
  X,
  type LucideIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

type NotificationType =
  | "order"
  | "payment"
  | "user"
  | "invite"
  | "security"
  | "subscription"
  | "support"
  | "review"
  | "system"
  | "mention"

type Notification = {
  id: number
  type: NotificationType
  title: string
  description: string
  time: string
  group: "new" | "earlier"
  unread: boolean
  user?: { name: string; avatar?: string }
  // Shows Accept / Decline buttons until the user responds
  needsResponse?: boolean
  response?: "accepted" | "declined"
}

type Filter = "all" | "unread" | "mentions"

const TYPE_META: Record<
  NotificationType,
  { icon: LucideIcon; color: string }
> = {
  order: {
    icon: ShoppingCart,
    color: "bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400",
  },
  payment: {
    icon: CreditCard,
    color:
      "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400",
  },
  user: {
    icon: UserPlus,
    color:
      "bg-violet-100 text-violet-600 dark:bg-violet-500/20 dark:text-violet-400",
  },
  invite: {
    icon: UserPlus,
    color:
      "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400",
  },
  security: {
    icon: ShieldCheck,
    color:
      "bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400",
  },
  subscription: {
    icon: RefreshCw,
    color: "bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400",
  },
  support: {
    icon: LifeBuoy,
    color: "bg-cyan-100 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400",
  },
  review: {
    icon: Star,
    color: "bg-lime-100 text-lime-600 dark:bg-lime-500/20 dark:text-lime-400",
  },
  system: {
    icon: Server,
    color:
      "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300",
  },
  mention: {
    icon: AtSign,
    color:
      "bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-500/20 dark:text-fuchsia-400",
  },
}

const initialNotifications: Notification[] = [
  {
    id: 1,
    type: "mention",
    title: "Olivia mentioned you",
    description: "“Can you review the Q4 dashboard before the meeting?”",
    time: "2m ago",
    group: "new",
    unread: true,
    user: {
      name: "Olivia Rhye",
      avatar: "https://i.pravatar.cc/64?img=47",
    },
  },
  {
    id: 2,
    type: "invite",
    title: "Workspace invitation",
    description: "Andi Lane invited you to join the Design workspace",
    time: "10m ago",
    group: "new",
    unread: true,
    needsResponse: true,
    user: { name: "Andi Lane", avatar: "https://i.pravatar.cc/64?img=13" },
  },
  {
    id: 3,
    type: "order",
    title: "New order placed",
    description: "Order #1234 · 3 items · ₹12,400",
    time: "25m ago",
    group: "new",
    unread: true,
  },
  {
    id: 4,
    type: "payment",
    title: "Payment received",
    description: "₹4,500 received from Northwind Traders",
    time: "1h ago",
    group: "new",
    unread: false,
  },
  {
    id: 5,
    type: "security",
    title: "New login detected",
    description: "Chrome on Windows · Ghāziābād, India",
    time: "2h ago",
    group: "new",
    unread: true,
  },
  {
    id: 6,
    type: "support",
    title: "Support ticket opened",
    description: "Kate Morrison submitted “Unable to export report”",
    time: "3h ago",
    group: "earlier",
    unread: false,
    user: {
      name: "Kate Morrison",
      avatar: "https://i.pravatar.cc/64?img=32",
    },
  },
  {
    id: 7,
    type: "subscription",
    title: "Subscription renewed",
    description: "Pro plan renewed for another 12 months",
    time: "Yesterday",
    group: "earlier",
    unread: false,
  },
  {
    id: 8,
    type: "review",
    title: "New 5-star review",
    description: "“Clean design and super easy to customize!”",
    time: "Yesterday",
    group: "earlier",
    unread: false,
  },
  {
    id: 9,
    type: "user",
    title: "New user registered",
    description: "Dev Osei joined your platform",
    time: "2d ago",
    group: "earlier",
    unread: false,
    user: { name: "Dev Osei", avatar: "https://i.pravatar.cc/64?img=15" },
  },
  {
    id: 10,
    type: "system",
    title: "Server restarted",
    description: "Production server was restarted successfully",
    time: "3d ago",
    group: "earlier",
    unread: false,
  },
]

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "unread", label: "Unread" },
  { value: "mentions", label: "Mentions" },
]

const EMPTY_COPY: Record<Filter, { title: string; text: string }> = {
  all: {
    title: "You're all caught up",
    text: "New notifications will show up here.",
  },
  unread: {
    title: "No unread notifications",
    text: "Everything has been read. Nice work!",
  },
  mentions: {
    title: "No mentions yet",
    text: "You'll see messages that mention you here.",
  },
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
}

export function NotificationDropdown() {
  const [items, setItems] = useState<Notification[]>(initialNotifications)
  const [filter, setFilter] = useState<Filter>("all")

  const unreadCount = items.filter((n) => n.unread).length
  const mentionCount = items.filter((n) => n.type === "mention").length

  const counts: Record<Filter, number> = {
    all: items.length,
    unread: unreadCount,
    mentions: mentionCount,
  }

  const visible = items.filter((n) => {
    if (filter === "unread") return n.unread
    if (filter === "mentions") return n.type === "mention"
    return true
  })

  const groups = [
    { label: "New", items: visible.filter((n) => n.group === "new") },
    { label: "Earlier", items: visible.filter((n) => n.group === "earlier") },
  ].filter((g) => g.items.length > 0)

  function update(id: number, patch: Partial<Notification>) {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, ...patch } : n)))
  }

  function remove(id: number) {
    setItems((prev) => prev.filter((n) => n.id !== id))
  }

  function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })))
  }

  function respond(id: number, response: "accepted" | "declined") {
    update(id, { response, needsResponse: false, unread: false })
  }

  return (
    <DropdownMenu>
      <div className="relative hidden md:flex">
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="h-10 w-10 rounded-full"
            aria-label="Notifications"
          >
            <Bell className="size-5.5" />
          </Button>
        </DropdownMenuTrigger>

        {unreadCount > 0 && (
          <span className="pointer-events-none absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-background bg-red-500 px-1.5 text-[10px] leading-none font-semibold whitespace-nowrap text-white shadow-sm">
            {unreadCount}
          </span>
        )}
      </div>

      <DropdownMenuContent
        align="end"
        className="w-[min(380px,calc(100vw-1rem))] overflow-hidden rounded-2xl p-0 shadow-xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold">Notifications</span>
            {unreadCount > 0 && (
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                {unreadCount} new
              </span>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="size-8"
            onClick={markAllRead}
            disabled={unreadCount === 0}
            title="Mark all as read"
            aria-label="Mark all as read"
          >
            <CheckCheck className="size-4" />
          </Button>
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-1 border-b px-3">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              className={cn(
                "relative flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium transition-colors",
                filter === f.value
                  ? "text-foreground after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:rounded-full after:bg-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {f.label}
              <span
                className={cn(
                  "rounded-full px-1.5 py-px text-[10px] tabular-nums",
                  filter === f.value
                    ? "bg-foreground text-background"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {counts[f.value]}
              </span>
            </button>
          ))}
        </div>

        {/* List */}
        <ScrollArea className="h-[380px]">
          {groups.length === 0 ? (
            <div className="flex h-[380px] flex-col items-center justify-center gap-3 px-6 text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <BellOff className="size-5" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium">
                  {EMPTY_COPY[filter].title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {EMPTY_COPY[filter].text}
                </p>
              </div>
            </div>
          ) : (
            groups.map((group) => (
              <div key={group.label}>
                <p className="bg-muted/40 px-4 py-1.5 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                  {group.label}
                </p>

                {group.items.map((item) => {
                  const meta = TYPE_META[item.type]
                  const Icon = meta.icon

                  return (
                    <div
                      key={item.id}
                      onClick={() => item.unread && update(item.id, { unread: false })}
                      className={cn(
                        "group/item relative flex cursor-pointer gap-3 border-b px-4 py-3 transition-colors last:border-b-0",
                        item.unread
                          ? "bg-muted/40 hover:bg-muted/70"
                          : "hover:bg-muted/50"
                      )}
                    >
                      {/* Avatar or icon tile */}
                      {item.user ? (
                        <div className="relative h-8 w-8 shrink-0">
                          <Avatar className="h-8 w-8">
                            <AvatarImage
                              src={item.user.avatar}
                              alt={item.user.name}
                            />
                            <AvatarFallback className="text-xs font-medium">
                              {getInitials(item.user.name)}
                            </AvatarFallback>
                          </Avatar>
                          <span
                            className={cn(
                              "absolute -right-1 -bottom-1 flex size-[18px] items-center justify-center rounded-full border-2 border-background",
                              meta.color
                            )}
                          >
                            <Icon className="size-2.5" />
                          </span>
                        </div>
                      ) : (
                        <div
                          className={cn(
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-md",
                            meta.color
                          )}
                        >
                          <Icon className="size-4" />
                        </div>
                      )}

                      {/* Content */}
                      <div className="flex min-w-0 flex-1 flex-col gap-0.5 pr-5">
                        <p
                          className={cn(
                            "truncate text-sm leading-tight",
                            item.unread ? "font-semibold" : "font-medium"
                          )}
                        >
                          {item.title}
                        </p>
                        <p className="line-clamp-2 text-xs text-muted-foreground">
                          {item.description}
                        </p>
                        <span className="mt-0.5 text-[11px] text-muted-foreground">
                          {item.time}
                        </span>

                        {item.needsResponse && (
                          <div className="mt-2 flex items-center gap-2">
                            <Button
                              size="sm"
                              className="h-6 px-3 text-xs"
                              onClick={(e) => {
                                e.stopPropagation()
                                respond(item.id, "accepted")
                              }}
                            >
                              Accept
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-6 px-3 text-xs"
                              onClick={(e) => {
                                e.stopPropagation()
                                respond(item.id, "declined")
                              }}
                            >
                              Decline
                            </Button>
                          </div>
                        )}

                        {item.response && (
                          <span
                            className={cn(
                              "mt-1.5 inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
                              item.response === "accepted"
                                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400"
                                : "bg-muted text-muted-foreground"
                            )}
                          >
                            {item.response === "accepted" ? (
                              <Check className="size-3" />
                            ) : (
                              <X className="size-3" />
                            )}
                            {item.response === "accepted"
                              ? "Accepted"
                              : "Declined"}
                          </span>
                        )}
                      </div>

                      {/* Unread dot (hidden while hover actions are visible) */}
                      {item.unread && (
                        <span className="absolute top-4 right-4 size-2 rounded-full bg-primary transition-opacity md:group-hover/item:opacity-0 md:group-focus-within/item:opacity-0" />
                      )}

                      {/* Hover actions */}
                      <div className="absolute top-2.5 right-3 flex items-center gap-0.5 rounded-md border bg-background p-0.5 shadow-sm transition-opacity md:opacity-0 md:group-hover/item:opacity-100 md:group-focus-within/item:opacity-100">
                        <button
                          type="button"
                          title={item.unread ? "Mark as read" : "Mark as unread"}
                          aria-label={
                            item.unread ? "Mark as read" : "Mark as unread"
                          }
                          onClick={(e) => {
                            e.stopPropagation()
                            update(item.id, { unread: !item.unread })
                          }}
                          className="flex size-6 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                          <Check className="size-3.5" />
                        </button>
                        <button
                          type="button"
                          title="Remove"
                          aria-label="Remove notification"
                          onClick={(e) => {
                            e.stopPropagation()
                            remove(item.id)
                          }}
                          className="flex size-6 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            ))
          )}
        </ScrollArea>

        {/* Footer */}
        <div className="flex items-center gap-2 border-t p-3">
          <Button
            variant="outline"
            size="icon"
            className="size-8 shrink-0"
            title="Notification settings"
            aria-label="Notification settings"
          >
            <Settings className="size-4" />
          </Button>
          <Button className="h-8 flex-1 text-sm">View all notifications</Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}