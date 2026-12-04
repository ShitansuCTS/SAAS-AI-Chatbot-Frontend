"use client"

import { useState } from "react"
import { Cart } from "@boxicons/react"
import { Check, Minus, Plus, ShoppingBag, Tag, Trash2, Truck, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

type CartItem = {
  id: number
  title: string
  variant?: string
  quantity: number
  price: number
  image?: string
}

const FREE_SHIPPING_THRESHOLD = 2000
const SHIPPING_FEE = 15
const PROMO_CODES: Record<string, number> = { SAVE10: 0.1 }

const initialItems: CartItem[] = [
  {
    id: 1,
    title: "Nike Sneakers",
    variant: "Size 9 · White",
    quantity: 1,
    price: 129,
    image: "/products/01.png",
  },
  {
    id: 2,
    title: "Wooden Chair",
    variant: "Oak · Set of 1",
    quantity: 2,
    price: 89,
    image: "/products/02.png",
  },
  {
    id: 3,
    title: "Modern Sofa",
    variant: "3-seater · Grey",
    quantity: 1,
    price: 499,
    image: "/products/03.png",
  },
  {
    id: 4,
    title: "Pink Couch",
    variant: "2-seater · Blush",
    quantity: 1,
    price: 349,
    image: "/products/04.png",
  },
  {
    id: 5,
    title: "Dining Table",
    variant: "6-seater · Walnut",
    quantity: 1,
    price: 259,
    image: "/products/05.png",
  },
  {
    id: 6,
    title: "Wireless Headphones",
    variant: "Noise cancelling · Black",
    quantity: 1,
    price: 199,
    image: "/products/06.png",
  },
  {
    id: 7,
    title: "Smart Watch",
    variant: "44mm · Silver",
    quantity: 1,
    price: 149,
    image: "/products/07.png",
  },
]

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

export function CartDropdown() {
  const [items, setItems] = useState<CartItem[]>(initialItems)
  const [promo, setPromo] = useState("")
  const [appliedCode, setAppliedCode] = useState<string | null>(null)
  const [promoError, setPromoError] = useState(false)

  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0)
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const discount = appliedCode ? subtotal * PROMO_CODES[appliedCode] : 0
  const shipping =
    items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
  const total = subtotal - discount + shipping

  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const shippingProgress = Math.min(
    100,
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100
  )

  function changeQuantity(id: number, delta: number) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    )
  }

  function removeItem(id: number) {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  function applyPromo() {
    const code = promo.trim().toUpperCase()
    if (code in PROMO_CODES) {
      setAppliedCode(code)
      setPromoError(false)
      setPromo("")
    } else {
      setPromoError(true)
    }
  }

  return (
    <DropdownMenu>
      <div className="relative hidden md:flex">
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 shrink-0 rounded-full"
            aria-label="Open cart"
          >
            <Cart className="block size-5.5 shrink-0" />
          </Button>
        </DropdownMenuTrigger>

        {itemCount > 0 && (
          <span className="pointer-events-none absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-background bg-red-500 px-1.5 text-[10px] leading-none font-semibold whitespace-nowrap text-white shadow-sm">
            {itemCount}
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
            <h3 className="text-sm font-semibold">My Cart</h3>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </span>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setItems([])
                setAppliedCode(null)
              }}
              className="text-xs font-medium text-muted-foreground transition-colors hover:text-destructive"
            >
              Clear all
            </button>
          )}
        </div>

        {items.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center gap-3 border-t px-6 py-14 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <ShoppingBag className="size-6" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium">Your cart is empty</p>
              <p className="text-xs text-muted-foreground">
                Add products to see them here.
              </p>
            </div>
            <Button variant="outline" className="mt-1 h-9 rounded-xl text-sm">
              Continue shopping
            </Button>
          </div>
        ) : (
          <>
            {/* Free shipping progress */}
            <div className="border-t bg-muted/30 px-4 py-3">
              <div className="mb-2 flex items-center gap-2 text-xs">
                <Truck
                  className={cn(
                    "size-4 shrink-0",
                    remainingForFree === 0
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-muted-foreground"
                  )}
                />
                {remainingForFree === 0 ? (
                  <span className="font-medium text-emerald-600 dark:text-emerald-400">
                    You've unlocked free shipping!
                  </span>
                ) : (
                  <span className="text-muted-foreground">
                    Add{" "}
                    <span className="font-semibold text-foreground">
                      {money.format(remainingForFree)}
                    </span>{" "}
                    more for free shipping
                  </span>
                )}
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-300",
                    remainingForFree === 0 ? "bg-emerald-500" : "bg-primary"
                  )}
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            {/* Cart items */}
            <div className="max-h-[300px] overflow-y-auto border-t [scrollbar-width:thin]">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="group/item relative flex items-center gap-3 border-b px-4 py-3 transition-colors last:border-b-0 hover:bg-muted/50"
                >
                  {/* Product image */}
                  <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-muted/50 p-1.5">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <span className="text-sm font-medium text-muted-foreground">
                        {item.title.charAt(0)}
                      </span>
                    )}
                  </div>

                  {/* Product info */}
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <div className="min-w-0 pr-6">
                      <h4 className="truncate text-sm leading-tight font-semibold">
                        {item.title}
                      </h4>
                      {item.variant && (
                        <p className="truncate text-xs text-muted-foreground">
                          {item.variant}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Quantity stepper */}
                      <div className="flex items-center rounded-lg border">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          disabled={item.quantity <= 1}
                          onClick={() => changeQuantity(item.id, -1)}
                          className="flex size-6 items-center justify-center rounded-l-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="min-w-6 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => changeQuantity(item.id, 1)}
                          className="flex size-6 items-center justify-center rounded-r-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>

                      {/* Line total */}
                      <div className="text-right">
                        <p className="text-sm font-semibold tabular-nums">
                          {money.format(item.price * item.quantity)}
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-[11px] text-muted-foreground tabular-nums">
                            {money.format(item.price)} each
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Remove */}
                  <button
                    type="button"
                    aria-label={`Remove ${item.title}`}
                    title="Remove"
                    onClick={() => removeItem(item.id)}
                    className="absolute top-2.5 right-3 flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                  >
                    <X className="size-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="space-y-3 border-t bg-muted/20 p-4">
              {/* Promo code */}
              {appliedCode ? (
                <div className="flex items-center justify-between rounded-lg border border-dashed border-emerald-500/50 bg-emerald-500/10 px-3 py-2 text-xs">
                  <span className="flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                    <Check className="size-3.5" />
                    {appliedCode} applied
                  </span>
                  <button
                    type="button"
                    onClick={() => setAppliedCode(null)}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        value={promo}
                        onChange={(e) => {
                          setPromo(e.target.value)
                          setPromoError(false)
                        }}
                        onKeyDown={(e) => {
                          // Keep the menu from hijacking typing (typeahead) and Enter
                          e.stopPropagation()
                          if (e.key === "Enter") applyPromo()
                        }}
                        placeholder="Promo code (try SAVE10)"
                        className="h-8 pl-8 text-xs"
                        aria-invalid={promoError}
                      />
                    </div>
                    <Button
                      variant="outline"
                      className="h-8 px-4 text-xs"
                      onClick={applyPromo}
                      disabled={!promo.trim()}
                    >
                      Apply
                    </Button>
                  </div>
                  {promoError && (
                    <p className="text-[11px] text-destructive">
                      That code isn't valid. Please try again.
                    </p>
                  )}
                </div>
              )}

              {/* Summary */}
              <dl className="space-y-1.5 text-sm">
                <div className="flex items-center justify-between text-muted-foreground">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums">{money.format(subtotal)}</dd>
                </div>
                {discount > 0 && (
                  <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400">
                    <dt>Discount</dt>
                    <dd className="tabular-nums">−{money.format(discount)}</dd>
                  </div>
                )}
                <div className="flex items-center justify-between text-muted-foreground">
                  <dt>Shipping</dt>
                  <dd className="tabular-nums">
                    {shipping === 0 ? "Free" : money.format(shipping)}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-t pt-2.5">
                  <dt className="text-base font-semibold">Total</dt>
                  <dd className="text-lg font-bold tabular-nums">
                    {money.format(total)}
                  </dd>
                </div>
              </dl>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" className="h-8 rounded-xl text-sm">
                  View cart
                </Button>
                <Button className="h-8 rounded-xl text-sm">Checkout</Button>
              </div>
            </div>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}