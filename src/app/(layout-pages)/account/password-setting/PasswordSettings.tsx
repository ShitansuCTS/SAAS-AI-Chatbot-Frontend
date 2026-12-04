"use client"

import { useMemo, useState } from "react"
import { Check, Eye, EyeOff, KeyRound, Loader2, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

/* ---------- helpers ---------- */

const RULES = [
  { label: "At least 8 characters", test: (p: string) => p.length >= 8 },
  { label: "Upper and lower case letters", test: (p: string) => /[A-Z]/.test(p) && /[a-z]/.test(p) },
  { label: "At least one number", test: (p: string) => /\d/.test(p) },
  { label: "At least one symbol", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
]

const STRENGTH_LABEL = ["Too weak", "Weak", "Fair", "Good", "Strong"]

function PasswordField({
  id,
  label,
  value,
  onChange,
  placeholder,
  autoComplete,
  error,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  autoComplete: string
  error?: string
}) {
  const [show, setShow] = useState(false)

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 pr-10"
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
        >
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}

/* ---------- page ---------- */

export default function PasswordSettings() {
  const [form, setForm] = useState({ current: "", next: "", confirm: "" })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }))

  const results = useMemo(() => RULES.map((r) => ({ ...r, ok: r.test(form.next) })), [form.next])
  const strength = results.filter((r) => r.ok).length
  const allRulesMet = strength === RULES.length

  const mismatch = form.confirm.length > 0 && form.next !== form.confirm
  const sameAsOld = form.next.length > 0 && form.next === form.current

  const canSubmit =
    !!form.current && allRulesMet && form.next === form.confirm && !sameAsOld && !saving

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    setSaving(true)
    setSaved(false)
    await new Promise((r) => setTimeout(r, 800)) // TODO: call your API
    setSaving(false)
    setSaved(true)
    setForm({ current: "", next: "", confirm: "" })
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="flex justify-center px-4 py-8">
      <Card className="relative isolate w-full max-w-xl gap-0 overflow-hidden rounded-2xl p-0">
        {/* Header with dot pattern */}
        <CardHeader className="relative isolate border-b p-6">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.2]
                       [background-image:radial-gradient(var(--muted-foreground)_1px,transparent_1px)]
                       [background-size:14px_14px]
                       [mask-image:linear-gradient(to_right,black,transparent_80%)]"
          />
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-muted">
              <KeyRound className="size-5" />
            </div>
            <div>
              <CardTitle className="text-xl font-semibold">Password</CardTitle>
              <CardDescription>Update your password to keep your account secure</CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <PasswordField
              id="currentPassword"
              label="Current password"
              value={form.current}
              onChange={set("current")}
              autoComplete="current-password"
              placeholder="Enter current password"
            />

            <div className="space-y-4">
              <PasswordField
                id="newPassword"
                label="New password"
                value={form.next}
                onChange={set("next")}
                autoComplete="new-password"
                placeholder="Enter new password"
                error={sameAsOld ? "New password must be different from the current one." : undefined}
              />

              {/* Strength meter + rules */}
              {form.next && (
                <div className="space-y-3 rounded-xl border bg-muted/30 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex flex-1 gap-1.5">
                      {RULES.map((_, i) => (
                        <div
                          key={i}
                          className={cn(
                            "h-1.5 flex-1 rounded-full transition-colors",
                            i < strength ? "bg-primary" : "bg-muted"
                          )}
                        />
                      ))}
                    </div>
                    <span className="w-16 text-right text-xs font-medium">{STRENGTH_LABEL[strength]}</span>
                  </div>

                  <ul className="grid gap-1.5 sm:grid-cols-2">
                    {results.map(({ label, ok }) => (
                      <li
                        key={label}
                        className={cn(
                          "flex items-center gap-2 text-xs transition-colors",
                          ok ? "text-foreground" : "text-muted-foreground"
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-4 shrink-0 items-center justify-center rounded-full",
                            ok ? "bg-primary text-primary-foreground" : "bg-muted"
                          )}
                        >
                          {ok ? <Check className="size-2.5" strokeWidth={3} /> : <X className="size-2.5" />}
                        </span>
                        {label}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <PasswordField
              id="confirmPassword"
              label="Confirm new password"
              value={form.confirm}
              onChange={set("confirm")}
              autoComplete="new-password"
              placeholder="Re-enter new password"
              error={mismatch ? "Passwords don't match." : undefined}
            />

            <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => setForm({ current: "", next: "", confirm: "" })}
                disabled={saving}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={!canSubmit} className="sm:min-w-36">
                {saving ? (
                  <Loader2 className="mr-1.5 size-4 animate-spin" />
                ) : saved ? (
                  <Check className="mr-1.5 size-4" />
                ) : null}
                {saved && !saving ? "Password updated" : "Save changes"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}