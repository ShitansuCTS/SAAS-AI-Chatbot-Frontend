"use client"

import { useMemo, useState } from "react"
import { Bell, Check, Loader2, Mail, ShieldAlert, Smartphone } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

/* ---------- data ---------- */

type Setting = {
  id: string
  title: string
  description: string
  defaultOn: boolean
}

type Group = {
  title: string
  icon: LucideIcon
  settings: Setting[]
}

const groups: Group[] = [
  {
    title: "Updates",
    icon: Bell,
    settings: [
      { id: "new-for-you", title: "New for you", description: "Tips, product news and recommendations picked for you", defaultOn: true },
      { id: "weekly-reports", title: "Weekly reports", description: "A summary of your activity, sent every Monday", defaultOn: false },
    ],
  },
  {
    title: "Security",
    icon: ShieldAlert,
    settings: [
      { id: "account-activity", title: "Account activity", description: "Changes to your profile, password and billing", defaultOn: false },
      { id: "new-browser", title: "New browser sign-in", description: "Alert me when a new browser is used to sign in", defaultOn: false },
      { id: "new-device", title: "New device linked", description: "Alert me when a new device is linked to my account", defaultOn: true },
    ],
  },
]

const allSettings = groups.flatMap((g) => g.settings)
const initialValues = Object.fromEntries(allSettings.map((s) => [s.id, s.defaultOn])) as Record<string, boolean>

/* ---------- page ---------- */

export default function NotificationSettings() {
  const [saved, setSaved] = useState(initialValues) // last saved state
  const [values, setValues] = useState(initialValues) // current edits
  const [saving, setSaving] = useState(false)
  const [justSaved, setJustSaved] = useState(false)

  const dirty = useMemo(() => allSettings.some((s) => values[s.id] !== saved[s.id]), [values, saved])
  const enabledCount = allSettings.filter((s) => values[s.id]).length

  const toggle = (id: string, on: boolean) => {
    setJustSaved(false)
    setValues((v) => ({ ...v, [id]: on }))
  }

  const setAll = (on: boolean) => {
    setJustSaved(false)
    setValues(Object.fromEntries(allSettings.map((s) => [s.id, on])) as Record<string, boolean>)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!dirty || saving) return
    setSaving(true)
    await new Promise((r) => setTimeout(r, 800)) // TODO: call your API with `values`
    setSaved(values)
    setSaving(false)
    setJustSaved(true)
    setTimeout(() => setJustSaved(false), 2500)
  }

  return (
    <div className="flex justify-center px-4 py-8">
      <Card className="w-full max-w-2xl gap-0 overflow-hidden rounded-2xl p-0">
        {/* Header with dot pattern */}
        <CardHeader className="relative isolate border-b p-6">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.2]
                       [background-image:radial-gradient(var(--muted-foreground)_1px,transparent_1px)]
                       [background-size:14px_14px]
                       [mask-image:linear-gradient(to_right,black,transparent_80%)]"
          />
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-muted">
                <Bell className="size-5" />
              </div>
              <div>
                <CardTitle className="text-xl font-semibold">Notification settings</CardTitle>
                <CardDescription>Choose what you want to be notified about</CardDescription>
              </div>
            </div>
            <span className="hidden text-xs tabular-nums text-muted-foreground sm:block">
              {enabledCount} of {allSettings.length} on
            </span>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <form onSubmit={handleSave} className="space-y-8">
            {/* Quick actions */}
            <div className="flex items-center justify-between gap-3 rounded-xl border bg-muted/30 px-4 py-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-muted-foreground" />
                <span className="text-muted-foreground">Send notifications to</span>
                <span className="font-medium">your email</span>
              </div>
              <div className="flex gap-1">
                <Button type="button" variant="ghost" size="sm" onClick={() => setAll(true)}>
                  Enable all
                </Button>
                <Button type="button" variant="ghost" size="sm" onClick={() => setAll(false)}>
                  Disable all
                </Button>
              </div>
            </div>

            {/* Groups */}
            {groups.map(({ title, icon: Icon, settings }) => (
              <section key={title} className="space-y-1">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <Icon className="size-4 text-muted-foreground" />
                  {title}
                </div>

                <div className="divide-y rounded-xl border">
                  {settings.map(({ id, title: name, description }) => (
                    <div key={id} className="flex items-center justify-between gap-4 p-4 transition hover:bg-muted/40">
                      <div className="min-w-0">
                        <Label htmlFor={id} className="text-sm font-medium">
                          {name}
                        </Label>
                        <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
                      </div>
                      <Switch id={id} checked={values[id]} onCheckedChange={(v) => toggle(id, v)} />
                    </div>
                  ))}
                </div>
              </section>
            ))}

            {/* Footer */}
            <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Smartphone className="size-3.5" />
                {dirty ? "You have unsaved changes" : "All changes saved"}
              </p>

              <div className="flex flex-col-reverse gap-3 sm:flex-row">
                <Button
                  type="button"
                  variant="outline"
                  disabled={!dirty || saving}
                  onClick={() => setValues(saved)}
                >
                  Reset
                </Button>
                <Button type="submit" disabled={!dirty || saving} className="sm:min-w-36">
                  {saving ? (
                    <Loader2 className="mr-1.5 size-4 animate-spin" />
                  ) : justSaved ? (
                    <Check className="mr-1.5 size-4" />
                  ) : null}
                  {justSaved && !saving ? "Saved" : "Save changes"}
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}