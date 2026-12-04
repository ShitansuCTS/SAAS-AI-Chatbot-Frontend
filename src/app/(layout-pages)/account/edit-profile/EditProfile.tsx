"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import {
  Camera,
  Check,
  Eye,
  EyeOff,
  Facebook,
  Instagram,
  Linkedin,
  Loader2,
  MapPin,
  ShieldCheck,
  Twitter,
  User,
  Share2,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

const BIO_MAX = 160

/* ---------- small helpers ---------- */

function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string
  label: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

function PasswordInput({
  id,
  value,
  onChange,
  autoComplete,
}: {
  id: string
  value: string
  onChange: (v: string) => void
  autoComplete: string
}) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative">
      <Input
        id={id}
        type={show ? "text" : "password"}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className="pr-10"
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? "Hide password" : "Show password"}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
      >
        {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  )
}

function getStrength(pw: string) {
  let score = 0
  if (pw.length >= 8) score++
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++
  if (/\d/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++
  return score // 0-4
}

const STRENGTH_LABEL = ["Too short", "Weak", "Fair", "Good", "Strong"]

function SaveButton({
  saving,
  saved,
  children,
}: {
  saving: boolean
  saved: boolean
  children: React.ReactNode
}) {
  return (
    <Button type="submit" disabled={saving} className="rounded-full px-6">
      {saving ? (
        <Loader2 className="mr-1.5 size-4 animate-spin" />
      ) : saved ? (
        <Check className="mr-1.5 size-4" />
      ) : null}
      {saved && !saving ? "Saved" : children}
    </Button>
  )
}

/* Fake save. Replace the timeout with your API call */
function useSave() {
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const save = async () => {
    setSaving(true)
    setSaved(false)
    await new Promise((r) => setTimeout(r, 800)) // TODO: API call
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }
  return { saving, saved, save }
}

/* ---------- data ---------- */

type Social = { key: string; name: string; icon: LucideIcon; connected: boolean; handle: string }

const initialSocials: Social[] = [
  { key: "facebook", name: "Facebook", icon: Facebook, connected: true, handle: "alex.martin" },
  { key: "twitter", name: "Twitter / X", icon: Twitter, connected: false, handle: "" },
  { key: "instagram", name: "Instagram", icon: Instagram, connected: true, handle: "alexmartin" },
  { key: "linkedin", name: "LinkedIn", icon: Linkedin, connected: false, handle: "" },
]

/* ---------- page ---------- */

export default function EditProfile() {
  /* Profile */
  const [avatar, setAvatar] = useState("https://randomuser.me/api/portraits/men/32.jpg")
  const fileRef = useRef<HTMLInputElement>(null)
  const [profile, setProfile] = useState({
    firstName: "Alex",
    lastName: "Martin",
    email: "alex.martin@example.com",
    location: "",
    bio: "",
  })
  const profileSave = useSave()

  /* Security */
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" })
  const [twoFactor, setTwoFactor] = useState(false)
  const securitySave = useSave()
  const strength = useMemo(() => getStrength(pw.next), [pw.next])
  const mismatch = pw.confirm.length > 0 && pw.next !== pw.confirm

  /* Social */
  const [socials, setSocials] = useState(initialSocials)
  const socialSave = useSave()

  // Free the object URL when the avatar changes or the page unmounts
  useEffect(() => {
    return () => {
      if (avatar.startsWith("blob:")) URL.revokeObjectURL(avatar)
    }
  }, [avatar])

  const onPickImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) return // 5 MB limit
    setAvatar(URL.createObjectURL(file))
    // TODO: upload `file` to your storage
  }

  const set = (k: keyof typeof profile) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setProfile((p) => ({ ...p, [k]: e.target.value }))

  const initials = `${profile.firstName[0] ?? ""}${profile.lastName[0] ?? ""}`.toUpperCase()

  return (
    <div className="flex justify-center">
      <Card className="relative w-full max-w-4xl gap-0 overflow-hidden p-0">
        {/* Banner */}
        <div className="relative isolate h-32 border-b bg-muted/40 sm:h-40">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 opacity-70
                       [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)]
                       [background-size:28px_28px]
                       [mask-image:linear-gradient(to_bottom,black,transparent_95%)]"
          />
          <div aria-hidden className="absolute -top-10 left-1/3 -z-10 h-40 w-72 rounded-full bg-primary/15 blur-[80px]" />
        </div>

        {/* Header: avatar + name */}
        <div className="flex flex-wrap items-end gap-5 px-6 sm:px-8">
          <div className="relative -mt-14 sm:-mt-16">
            {avatar ? (
              <img
                src={avatar}
                alt={`${profile.firstName} ${profile.lastName}`}
                className="size-28 rounded-full border-4 border-card object-cover shadow-md sm:size-32"
              />
            ) : (
              <div className="flex size-28 items-center justify-center rounded-full border-4 border-card bg-muted text-3xl font-semibold shadow-md sm:size-32">
                {initials}
              </div>
            )}
            <Button
              type="button"
              size="icon"
              variant="secondary"
              onClick={() => fileRef.current?.click()}
              aria-label="Change profile photo"
              className="absolute bottom-1 right-1 size-8 rounded-full border shadow"
            >
              <Camera className="size-4" />
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg"
              onChange={onPickImage}
              className="hidden"
            />
          </div>

          <div className="pb-1">
            <h2 className="text-xl font-semibold tracking-tight">
              {profile.firstName} {profile.lastName}
            </h2>
            <p className="text-sm text-muted-foreground">{profile.email}</p>
          </div>
        </div>
        <p className="px-6 pt-3 text-xs text-muted-foreground sm:px-8">
          PNG or JPG, up to 5 MB. 1200×1200 px recommended.
        </p>

        {/* Tabs */}
        <Tabs defaultValue="profile" className="w-full p-6 sm:p-8">
          <TabsList className="mb-8">
            <TabsTrigger value="profile" className="gap-2 px-5 py-2.5">
              <User className="size-4" /> Profile
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-2 px-5 py-2.5">
              <ShieldCheck className="size-4" /> Security
            </TabsTrigger>
            <TabsTrigger value="social" className="gap-2 px-5 py-2.5">
              <Share2 className="size-4" /> Social
            </TabsTrigger>
          </TabsList>

          {/* ===== PROFILE ===== */}
          <TabsContent value="profile">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                profileSave.save()
              }}
              className="space-y-6"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="firstName" label="First name">
                  <Input id="firstName" value={profile.firstName} onChange={set("firstName")} autoComplete="given-name" />
                </Field>
                <Field id="lastName" label="Last name">
                  <Input id="lastName" value={profile.lastName} onChange={set("lastName")} autoComplete="family-name" />
                </Field>
                <Field id="email" label="Email">
                  <Input id="email" type="email" value={profile.email} onChange={set("email")} autoComplete="email" />
                </Field>
                <Field id="location" label="Location">
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="location"
                      placeholder="City, Country"
                      value={profile.location}
                      onChange={set("location")}
                      className="pl-9"
                    />
                  </div>
                </Field>
              </div>

              <Field id="bio" label="Bio">
                <Textarea
                  id="bio"
                  placeholder="Write something about yourself..."
                  maxLength={BIO_MAX}
                  value={profile.bio}
                  onChange={set("bio")}
                  className="min-h-[120px] resize-none"
                />
                <p className="text-right text-xs tabular-nums text-muted-foreground">
                  {profile.bio.length}/{BIO_MAX}
                </p>
              </Field>

              <div className="flex justify-end border-t pt-6">
                <SaveButton saving={profileSave.saving} saved={profileSave.saved}>
                  Save profile
                </SaveButton>
              </div>
            </form>
          </TabsContent>

          {/* ===== SECURITY ===== */}
          <TabsContent value="security">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (mismatch || !pw.next) return
                securitySave.save()
              }}
              className="space-y-6"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field id="currentPassword" label="Current password">
                    <PasswordInput
                      id="currentPassword"
                      value={pw.current}
                      onChange={(v) => setPw((p) => ({ ...p, current: v }))}
                      autoComplete="current-password"
                    />
                  </Field>
                </div>

                <Field id="newPassword" label="New password">
                  <PasswordInput
                    id="newPassword"
                    value={pw.next}
                    onChange={(v) => setPw((p) => ({ ...p, next: v }))}
                    autoComplete="new-password"
                  />
                </Field>

                <Field id="confirmPassword" label="Confirm password">
                  <PasswordInput
                    id="confirmPassword"
                    value={pw.confirm}
                    onChange={(v) => setPw((p) => ({ ...p, confirm: v }))}
                    autoComplete="new-password"
                  />
                  {mismatch && <p className="text-xs text-destructive">Passwords don&apos;t match.</p>}
                </Field>
              </div>

              {/* Strength meter */}
              {pw.next && (
                <div className="space-y-2">
                  <div className="flex gap-1.5">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={cn(
                          "h-1.5 flex-1 rounded-full transition-colors",
                          i < strength ? "bg-primary" : "bg-muted"
                        )}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Strength: <span className="font-medium text-foreground">{STRENGTH_LABEL[strength]}</span>. Use 8+
                    characters with upper and lower case, a number and a symbol.
                  </p>
                </div>
              )}

              {/* 2FA */}
              <div className="flex items-center justify-between gap-4 rounded-xl border p-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                    <ShieldCheck className="size-5" />
                  </div>
                  <div>
                    <Label htmlFor="2fa" className="text-sm font-medium">
                      Two-factor authentication
                    </Label>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                  </div>
                </div>
                <Switch id="2fa" checked={twoFactor} onCheckedChange={setTwoFactor} />
              </div>

              <div className="flex justify-end border-t pt-6">
                <SaveButton saving={securitySave.saving} saved={securitySave.saved}>
                  Update security
                </SaveButton>
              </div>
            </form>
          </TabsContent>

          {/* ===== SOCIAL ===== */}
          <TabsContent value="social">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                socialSave.save()
              }}
              className="space-y-3"
            >
              {socials.map(({ key, name, icon: Icon, connected, handle }) => (
                <div
                  key={key}
                  className="flex items-center justify-between gap-4 rounded-xl border p-4 transition hover:bg-muted/40"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                      <Icon className="size-5" />
                    </div>
                    <div className="min-w-0">
                      <Label htmlFor={`social-${key}`} className="text-sm font-medium">
                        {name}
                      </Label>
                      <p className="truncate text-xs text-muted-foreground">
                        {connected && handle ? `@${handle}` : "Not connected"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {connected && (
                      <Badge variant="secondary" className="hidden rounded-full sm:inline-flex">
                        Connected
                      </Badge>
                    )}
                    <Switch
                      id={`social-${key}`}
                      checked={connected}
                      onCheckedChange={(v) =>
                        setSocials((list) => list.map((s) => (s.key === key ? { ...s, connected: v } : s)))
                      }
                    />
                  </div>
                </div>
              ))}

              <div className="flex justify-end border-t pt-6">
                <SaveButton saving={socialSave.saving} saved={socialSave.saved}>
                  Save social settings
                </SaveButton>
              </div>
            </form>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  )
}