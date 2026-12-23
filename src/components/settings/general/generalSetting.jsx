"use client"

import { useCallback, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { GlobalLoader } from "@/components/ui/global-loader";

const API_URL = (
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"
).replace(/\/$/, "")

const EMPTY_SETTINGS = {
    company_name: "",
    logo_url: "",
    agent_name: "",
    system_prompt: "",
    fallback_message: "",
    starter_questions: ["", ""],
    support_email: "",
    support_phone: "",
}

export default function GeneralSetting() {
    const [settings, setSettings] = useState({ ...EMPTY_SETTINGS })
    const [savedSettings, setSavedSettings] = useState({ ...EMPTY_SETTINGS })
    const [widgetSettings, setWidgetSettings] = useState({})
    const [published, setPublished] = useState(true)
    const [updatedAt, setUpdatedAt] = useState("")
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [isDirty, setIsDirty] = useState(false)
    const [error, setError] = useState("")
    const [message, setMessage] = useState("")

    const fetchConfig = useCallback(async (successMessage = "Configuration loaded successfully") => {
        try {
            setLoading(true)
            setError("")
            setMessage("")

            const response = await fetch(`${API_URL}/api/admin/company-configuration`)

            if (!response.ok) {
                throw new Error("Failed to fetch configuration")
            }

            const data = await response.json()
            const responseSettings = data.settings || {}
            const responseWidgetSettings = responseSettings.widget || {}
            const loadedSettings = Object.fromEntries(
                Object.keys(EMPTY_SETTINGS).map((key) => [
                    key,
                    key === "starter_questions"
                        ? Array.isArray(responseWidgetSettings.starter_questions)
                            ? [responseWidgetSettings.starter_questions[0] || "", responseWidgetSettings.starter_questions[1] || ""]
                            : ["", ""]
                        : responseSettings[key] || "",
                ])
            )

            setSettings(loadedSettings)
            setSavedSettings(loadedSettings)
            setWidgetSettings(responseWidgetSettings)
            setUpdatedAt(data.updated_at || "")
            setIsDirty(false)
            setMessage(successMessage)
        } catch (requestError) {
            setError(requestError.message)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchConfig()
    }, [fetchConfig])

    const updateSetting = (key, value) => {
        setSettings((currentSettings) => ({
            ...currentSettings,
            [key]: value,
        }))
        setIsDirty(true)
        setMessage("")
    }

    const discardChanges = () => {
        setSettings({ ...savedSettings })
        setIsDirty(false)
        setError("")
        setMessage("")
    }

    const saveConfig = async () => {
        try {
            setSaving(true)
            setError("")
            setMessage("")

            const { starter_questions, ...companySettings } = settings;
            delete companySettings.updated_at;

            const response = await fetch(`${API_URL}/api/admin/company-configuration`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    settings: {
                        ...companySettings,
                        logo_url: companySettings.logo_url || null,
                        widget: {
                            ...widgetSettings,
                            starter_questions,
                        },
                    },
                }),
            })

            if (!response.ok) {
                const errorData = await response.json().catch(() => null)
                throw new Error(
                    errorData?.detail || "Failed to save configuration"
                )
            }

            await fetchConfig("Configuration saved successfully!")
        } catch (requestError) {
            setError(requestError.message)
        } finally {
            setSaving(false)
        }
    }

    const isBusy = loading || saving
    const updatedAtDate = updatedAt ? new Date(updatedAt) : null
    const formattedUpdatedAt =
        updatedAtDate && !Number.isNaN(updatedAtDate.getTime())
            ? updatedAtDate.toLocaleString(undefined, {
                dateStyle: "medium",
                timeStyle: "short",
            })
            : "Date unavailable"

    return (
        <div className="space-y-6">
            {/* PAGE HEADER */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-semibold">General Settings</h2>
                    <p className="text-sm text-muted-foreground">
                        Manage your company configuration
                    </p>
                </div>

                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        onClick={discardChanges}
                        disabled={isBusy || !isDirty}
                    >
                        Discard
                    </Button>
                    <Button onClick={saveConfig} disabled={isBusy || !isDirty}>
                        {saving ? "Saving..." : "Save Changes"}
                    </Button>
                </div>
            </div>

            {loading && <GlobalLoader
                open={loading}
                message="Loading your website preview..."
            />}

            {/* CONTENT */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* LEFT COLUMN */}
                <div className="space-y-6 lg:col-span-2">
                    {/* GENERAL INFO */}
                    <Card>
                        <CardHeader>
                            <CardTitle>General Information</CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="company-name">Company Name</Label>
                                <Input
                                    id="company-name"
                                    placeholder="Enter company name"
                                    value={settings.company_name}
                                    onChange={(event) =>
                                        updateSetting("company_name", event.target.value)
                                    }
                                    disabled={loading}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="agent-name">Agent Name</Label>
                                <Input
                                    id="agent-name"
                                    placeholder="Enter agent name (e.g. Nova)"
                                    value={settings.agent_name}
                                    onChange={(event) =>
                                        updateSetting("agent_name", event.target.value)
                                    }
                                    disabled={loading}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="support-email">Support Email</Label>
                                <Input
                                    id="support-email"
                                    type="email"
                                    placeholder="Enter support email"
                                    value={settings.support_email}
                                    onChange={(event) =>
                                        updateSetting("support_email", event.target.value)
                                    }
                                    disabled={loading}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="support-phone">Support Phone</Label>
                                <Input
                                    id="support-phone"
                                    type="tel"
                                    placeholder="Enter support phone number"
                                    value={settings.support_phone}
                                    onChange={(event) =>
                                        updateSetting("support_phone", event.target.value)
                                    }
                                    disabled={loading}
                                />
                            </div>
                        </CardContent>

                        <CardContent className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2 md:col-span-2">
                                <Label htmlFor="fallback-message">Fallback Message</Label>
                                <Textarea
                                    id="fallback-message"
                                    rows={4}
                                    placeholder="Enter the message shown when the AI cannot answer..."
                                    value={settings.fallback_message}
                                    onChange={(event) =>
                                        updateSetting("fallback_message", event.target.value)
                                    }
                                    disabled={loading}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* AI CONFIGURATION */}
                    <Card>
                        <CardHeader>
                            <CardTitle>AI Configuration</CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4 md:grid-cols-3">
                            <div className="space-y-2 md:col-span-3">
                                <Label htmlFor="system-prompt">System Prompt</Label>
                                <Textarea
                                    id="system-prompt"
                                    rows={8}
                                    maxLength={12000}
                                    placeholder="Enter custom system prompt..."
                                    value={settings.system_prompt}
                                    onChange={(event) => updateSetting("system_prompt", event.target.value)}
                                    disabled={loading}
                                />
                                <p className="text-sm text-muted-foreground">
                                    {settings.system_prompt.length}/12000 characters
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                </div>

                {/* RIGHT SIDEBAR */}
                <div className="space-y-6">
                    {/* STATUS */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Status</CardTitle>
                        </CardHeader>
                        <CardContent className="flex items-center gap-3">
                            <Switch
                                checked={published}
                                onCheckedChange={setPublished}
                            />
                            <span className="text-sm text-muted-foreground">
                                {published ? "Published" : "Draft"}
                            </span>
                            <span className="ml-auto text-right text-xs text-muted-foreground">
                                {formattedUpdatedAt}
                            </span>
                        </CardContent>
                    </Card>

                    {/* COMPANY LOGO */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Company Logo</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="logo-url">Logo URL</Label>
                                <Input
                                    id="logo-url"
                                    type="url"
                                    placeholder="Enter logo URL"
                                    value={settings.logo_url}
                                    onChange={(event) => updateSetting("logo_url", event.target.value)}
                                    disabled={loading}
                                />
                            </div>

                            {settings.logo_url && (
                                <div>
                                    <img
                                        src={settings.logo_url}
                                        alt="Company logo"
                                        className="h-8 object-contain"
                                    />
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* STARTER QUESTIONS */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Starter Questions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {[0, 1].map((index) => (
                                <div className="space-y-2" key={index}>
                                    <Label htmlFor={`starter-question-${index + 1}`}>
                                        Question {index + 1}
                                    </Label>
                                    <Input
                                        id={`starter-question-${index + 1}`}
                                        placeholder={`Enter starter question ${index + 1}`}
                                        value={settings.starter_questions[index]}
                                        onChange={(event) =>
                                            updateSetting(
                                                "starter_questions",
                                                settings.starter_questions.map((question, questionIndex) =>
                                                    questionIndex === index ? event.target.value : question
                                                )
                                            )
                                        }
                                        disabled={loading}
                                    />
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
