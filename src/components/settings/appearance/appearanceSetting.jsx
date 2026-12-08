"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Bot, Menu, Mic, RefreshCw, Send, X } from "lucide-react"
import ReactMarkdown from "react-markdown"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { GlobalLoader } from "@/components/ui/global-loader"

const API_URL = (
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"
).replace(/\/$/, "")

export const DEFAULT_WIDGET_SETTINGS = {
    primary_color: "#2563EB",
    position: "right",
    header_title: "Nova",
    welcome_message: "Hi! How can I help you today?",
    input_placeholder: "Type your message...",
    show_disclaimer: true,
    show_powered_by: true,
}

const POSITION_CLASSES = {
    right: "items-end justify-end",
    left: "items-end justify-start",
}

const formatChatMarkdown = (content) =>
    String(content ?? "").replace(/[ \t]+-[ \t]+(?=\*\*[^*\n]+:\*\*)/g, "\n- ")

const EMPTY_LEAD_FORM = {
    name: "",
    email: "",
    phone: "",
    consent: false,
}

export default function AppearanceSetting() {
    const [widgetSettings, setWidgetSettings] = useState({
        ...DEFAULT_WIDGET_SETTINGS,
    })
    const [savedWidgetSettings, setSavedWidgetSettings] = useState({
        ...DEFAULT_WIDGET_SETTINGS,
    })
    const [logoUrl, setLogoUrl] = useState("")
    const [savedLogoUrl, setSavedLogoUrl] = useState("")
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [isDirty, setIsDirty] = useState(false)
    const [error, setError] = useState("")
    const [message, setMessage] = useState("")

    const fetchConfig = useCallback(async (successMessage = "Appearance settings loaded.") => {
        try {
            setLoading(true)
            setError("")
            setMessage("")

            const response = await fetch(`${API_URL}/api/admin/company-configuration`)

            if (!response.ok) {
                throw new Error("Failed to fetch appearance settings.")
            }

            const data = await response.json()
            const responseSettings = data.settings || {}
            const responseWidgetSettings = responseSettings.widget || {}
            const loadedWidgetSettings = {
                ...DEFAULT_WIDGET_SETTINGS,
                ...Object.fromEntries(
                    Object.keys(DEFAULT_WIDGET_SETTINGS)
                        .filter((key) => responseWidgetSettings[key] !== undefined)
                        .map((key) => [key, responseWidgetSettings[key]])
                ),
            }
            const loadedLogoUrl = responseSettings.logo_url || ""

            setWidgetSettings(loadedWidgetSettings)
            setSavedWidgetSettings(loadedWidgetSettings)
            setLogoUrl(loadedLogoUrl)
            setSavedLogoUrl(loadedLogoUrl)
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

    const updateWidgetSetting = (key, value) => {
        setWidgetSettings((currentSettings) => ({
            ...currentSettings,
            [key]: value,
        }))
        setIsDirty(true)
        setMessage("")
    }

    const updateLogoUrl = (value) => {
        setLogoUrl(value)
        setIsDirty(true)
        setMessage("")
    }

    const discardChanges = () => {
        setWidgetSettings({ ...savedWidgetSettings })
        setLogoUrl(savedLogoUrl)
        setIsDirty(false)
        setError("")
        setMessage("")
    }

    const saveConfig = async () => {
        try {
            setSaving(true)
            setError("")
            setMessage("")

            const response = await fetch(`${API_URL}/api/admin/company-configuration`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    settings: {
                        logo_url: logoUrl || null,
                        widget: widgetSettings,
                    },
                }),
            })

            if (!response.ok) {
                const errorData = await response.json().catch(() => null)
                const detail = errorData?.detail
                const errorMessage = Array.isArray(detail)
                    ? detail.map((item) => item.msg).filter(Boolean).join(" ")
                    : detail
                throw new Error(errorMessage || "Failed to save appearance settings.")
            }

            await fetchConfig("Appearance settings saved successfully.")
        } catch (requestError) {
            setError(requestError.message)
        } finally {
            setSaving(false)
        }
    }

    const isBusy = loading || saving

    return (
        <div className="space-y-6">
            {/* PAGE HEADER */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-semibold">Appearance Settings</h2>
                    <p className="text-sm text-muted-foreground">
                        Customize the chatbot displayed on your website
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

            {/* {(error || message) && (
                <p
                    role={error ? "alert" : "status"}
                    className={`text-sm ${error ? "text-destructive" : "text-muted-foreground"}`}
                >
                    {error || message}
                </p>
            )} */}

            {/* CONTENT */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* LEFT COLUMN */}
                <div className="space-y-6 lg:col-span-1">
                    {/* GENERAL INFO */}
                    <Card>
                        <CardHeader>
                            <CardTitle>General Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="widget-primary-color">Primary Color</Label>
                                <div className="flex items-center gap-3">
                                    <Input
                                        id="widget-primary-color"
                                        type="color"
                                        className="h-10 w-16 p-1"
                                        value={widgetSettings.primary_color}
                                        onChange={(event) =>
                                            updateWidgetSetting("primary_color", event.target.value)
                                        }
                                        disabled={loading}
                                    />
                                    <Input
                                        aria-label="Primary color value"
                                        value={widgetSettings.primary_color}
                                        readOnly
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="widget-position">Widget Position</Label>
                                <Select
                                    value={widgetSettings.position}
                                    onValueChange={(value) =>
                                        updateWidgetSetting("position", value)
                                    }
                                    disabled={loading}
                                >
                                    <SelectTrigger id="widget-position">
                                        <SelectValue placeholder="Select position" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="left">Bottom left</SelectItem>
                                        <SelectItem value="right">Bottom right</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="widget-header-title">Header Title</Label>
                                <Input
                                    id="widget-header-title"
                                    value={widgetSettings.header_title}
                                    onChange={(event) =>
                                        updateWidgetSetting("header_title", event.target.value)
                                    }
                                    maxLength={100}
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
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="widget-welcome-message">Welcome Message</Label>
                                <Textarea
                                    id="widget-welcome-message"
                                    rows={3}
                                    maxLength={500}
                                    value={widgetSettings.welcome_message}
                                    onChange={(event) =>
                                        updateWidgetSetting("welcome_message", event.target.value)
                                    }
                                    disabled={loading}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="widget-input-placeholder">
                                    Input Placeholder
                                </Label>
                                <Input
                                    id="widget-input-placeholder"
                                    value={widgetSettings.input_placeholder}
                                    onChange={(event) =>
                                        updateWidgetSetting("input_placeholder", event.target.value)
                                    }
                                    maxLength={120}
                                    disabled={loading}
                                />
                            </div>

                            <div className="flex items-center justify-between gap-4">
                                <Label htmlFor="widget-disclaimer">Show Disclaimer</Label>
                                <Switch
                                    id="widget-disclaimer"
                                    checked={widgetSettings.show_disclaimer}
                                    onCheckedChange={(checked) =>
                                        updateWidgetSetting("show_disclaimer", checked)
                                    }
                                    disabled={loading}
                                />
                            </div>

                            <div className="flex items-center justify-between gap-4">
                                <Label htmlFor="widget-powered-by">Show Powered By</Label>
                                <Switch
                                    id="widget-powered-by"
                                    checked={widgetSettings.show_powered_by}
                                    onCheckedChange={(checked) =>
                                        updateWidgetSetting("show_powered_by", checked)
                                    }
                                    disabled={loading}
                                />
                            </div>
                        </CardContent>
                    </Card>

                </div>

                {loading && <GlobalLoader
                    open={loading}
                    message="Loading your website preview..."
                />}
                {/* LIVE PREVIEW */}
                <div className="lg:col-span-2">
                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle>Live Preview</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div
                                className={`flex min-h-[540px] rounded-xl border bg-muted/40 p-3 sm:p-4 ${POSITION_CLASSES[widgetSettings.position] ||
                                    POSITION_CLASSES.right
                                    }`}
                            >
                                <ChatWidgetPreview
                                    settings={widgetSettings}
                                    logoUrl={logoUrl}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}



export function ChatWidgetPreview({
    settings = DEFAULT_WIDGET_SETTINGS,
    logoUrl = "",
    messages: controlledMessages,
    loading = false,
    error = "",
    onSendMessage,
    onStartNewConversation,
    historySessions: providedHistorySessions,
    activeSessionId: providedActiveSessionId,
    onSelectHistorySession,
    size = "default",
    isOpen = true,
}) {
    const [message, setMessage] = useState("")
    const [chatSessions, setChatSessions] = useState([
        { id: 1, title: "New chat", messages: [], updatedAt: 0 },
    ])
    const [localActiveSessionId, setLocalActiveSessionId] = useState(1)
    const [historyOpen, setHistoryOpen] = useState(false)
    const [isListening, setIsListening] = useState(false)
    const [voiceError, setVoiceError] = useState("")
    const [leadForm, setLeadForm] = useState(EMPTY_LEAD_FORM)
    const [leadError, setLeadError] = useState("")
    const [leadSubmitting, setLeadSubmitting] = useState(false)
    const [submittedLeadSessions, setSubmittedLeadSessions] = useState([])
    const [leadSuccessVisible, setLeadSuccessVisible] = useState(false)
    const nextSessionId = useRef(2)
    const recognitionRef = useRef(null)

    const activeSessionId = providedActiveSessionId ?? localActiveSessionId
    const activeSession = chatSessions.find(
        (session) => session.id === localActiveSessionId
    )
    const messages = Array.isArray(controlledMessages)
        ? controlledMessages
        : activeSession?.messages || []
    const previousSessions = providedHistorySessions || chatSessions
        .filter((session) => session.messages.length > 0)
        .sort((first, second) => second.updatedAt - first.updatedAt)
    const showLeadForm = messages.some(
        (chatMessage) =>
            chatMessage.role === "assistant" && chatMessage.showLeadForm === true
    )
    const leadSubmitted = submittedLeadSessions.includes(activeSessionId)

    useEffect(() => {
        return () => recognitionRef.current?.stop()
    }, [])

    useEffect(() => {
        if (!isOpen) {
            setLeadSuccessVisible(false)
            if (isListening && recognitionRef.current) {
                recognitionRef.current.stop()
                recognitionRef.current = null
                setIsListening(false)
            }
        }
    }, [isOpen, isListening])

    useEffect(() => {
        setLeadForm({ ...EMPTY_LEAD_FORM })
        setLeadError("")
        setLeadSuccessVisible(false)
    }, [activeSessionId])

    const handleSend = () => {
        const text = message.trim()
        if (!text || loading || leadSubmitting) return

        setLeadSuccessVisible(false)
        if (onSendMessage) {
            onSendMessage(text)
            setMessage("")
            setVoiceError("")
            return
        }

        if (!activeSession) return

        setChatSessions((sessions) =>
            sessions.map((session) => {
                if (session.id !== localActiveSessionId) return session

                return {
                    ...session,
                    title:
                        session.messages.length === 0
                            ? text.slice(0, 40)
                            : session.title,
                    messages: [...session.messages, { role: "user", content: text }],
                    updatedAt: Date.now(),
                }
            })
        )
        setMessage("")
        setVoiceError("")
    }

    const startNewConversation = () => {
        if (onStartNewConversation) {
            onStartNewConversation()
            setMessage("")
            setHistoryOpen(false)
            return
        }

        const newSession = {
            id: nextSessionId.current++,
            title: "New chat",
            messages: [],
            updatedAt: Date.now(),
        }

        setChatSessions((sessions) => [
            ...sessions.filter(
                (session) =>
                    session.id !== localActiveSessionId || session.messages.length > 0
            ),
            newSession,
        ])
        setLocalActiveSessionId(newSession.id)
        setHistoryOpen(false)
        setMessage("")
    }

    const toggleVoiceInput = () => {
        if (isListening) {
            recognitionRef.current?.stop()
            return
        }

        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition

        if (!SpeechRecognition) {
            setVoiceError("Voice input is not supported in this browser.")
            return
        }

        const recognition = new SpeechRecognition()
        recognition.lang = navigator.language || "en-US"
        recognition.interimResults = false
        recognition.maxAlternatives = 1
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript
            if (transcript) {
                setMessage((currentMessage) =>
                    currentMessage
                        ? `${currentMessage} ${transcript}`
                        : transcript
                )
            }
        }
        recognition.onerror = () => {
            setVoiceError("Voice input could not be started.")
            setIsListening(false)
        }
        recognition.onend = () => {
            recognitionRef.current = null
            setIsListening(false)
        }

        try {
            recognition.start()
            recognitionRef.current = recognition
            setIsListening(true)
            setVoiceError("")
        } catch {
            setVoiceError("Voice input could not be started.")
            setIsListening(false)
        }
    }

    const selectSession = (sessionId) => {
        if (onSelectHistorySession) {
            const session = previousSessions.find(
                (item) => (item.id ?? item.session_id) === sessionId
            )
            if (session) onSelectHistorySession(session)
        } else {
            setLocalActiveSessionId(sessionId)
        }
        setHistoryOpen(false)
        setMessage("")
    }

    const updateLeadField = (field, value) => {
        setLeadForm((currentForm) => ({ ...currentForm, [field]: value }))
        setLeadError("")
    }

    const submitLead = async (event) => {
        event.preventDefault()
        if (leadSubmitting) return

        const name = leadForm.name.trim()
        const email = leadForm.email.trim()
        const phone = leadForm.phone.trim()
        const phoneDigits = phone.replace(/\D/g, "")

        if (!name) {
            setLeadError("Please enter your name.")
            return
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setLeadError("Please enter a valid email address.")
            return
        }
        if (phoneDigits.length < 7 || phoneDigits.length > 15) {
            setLeadError("Please enter a valid phone number.")
            return
        }
        if (!leadForm.consent) {
            setLeadError("Please provide consent before submitting.")
            return
        }
        if (!activeSessionId) {
            setLeadError("The chat session is not ready. Please try again.")
            return
        }

        setLeadSubmitting(true)
        setLeadError("")

        try {
            const response = await fetch(`${API_URL}/api/leads`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    session_id: activeSessionId,
                    name,
                    email,
                    phone,
                    consent: leadForm.consent,
                }),
            })
            const responseText = await response.text()
            const data = responseText ? JSON.parse(responseText) : {}

            if (!response.ok) {
                const detail = Array.isArray(data.detail)
                    ? data.detail[0]?.msg
                    : data.detail
                throw new Error(
                    (typeof detail === "string" && detail) ||
                    data.message ||
                    "Unable to submit your details. Please try again."
                )
            }

            setSubmittedLeadSessions((sessions) =>
                sessions.includes(activeSessionId)
                    ? sessions
                    : [...sessions, activeSessionId]
            )
            setLeadSuccessVisible(true)
            setLeadForm({ ...EMPTY_LEAD_FORM })
        } catch (requestError) {
            setLeadError(
                requestError.message || "Unable to submit your details. Please try again."
            )
        } finally {
            setLeadSubmitting(false)
        }
    }

    return (
        <div
            className={`relative flex ${size === "large"
                ? "h-[520px] max-h-[calc(100dvh-2rem)]"
                : "h-[480px] max-h-[calc(100dvh-12rem)] min-h-[360px]"
                } w-full max-w-[340px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md`}
        >
            {historyOpen && (
                <>
                    <button
                        type="button"
                        aria-label="Close chat history"
                        className="absolute inset-0 z-20 cursor-default bg-black/20"
                        onClick={() => setHistoryOpen(false)}
                    />
                    <aside className="absolute inset-y-0 left-0 z-30 flex w-3/4 max-w-[240px] flex-col border-r border-gray-200 bg-white shadow-lg">
                        <div className="flex h-12 shrink-0 items-center justify-between border-b px-3">
                            <h3 className="text-sm font-semibold">Chat history</h3>
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => setHistoryOpen(false)}
                                aria-label="Close chat history"
                            >
                                <X className="size-4" />
                            </Button>
                        </div>
                        <div className="flex-1 space-y-1 overflow-y-auto p-2">
                            {previousSessions.length === 0 ? (
                                <p className="p-3 text-center text-xs text-gray-500">
                                    No previous chats yet.
                                </p>
                            ) : (
                                previousSessions.map((session) => {
                                    const sessionId = session.id ?? session.session_id
                                    const sessionMessages = session.messages || []
                                    const lastMessage =
                                        sessionMessages[sessionMessages.length - 1]?.content ||
                                        session.last_message ||
                                        ""
                                    const sessionDate =
                                        session.updatedAt ||
                                        session.last_activity

                                    return (
                                        <button
                                            key={sessionId}
                                            type="button"
                                            className={`w-full rounded-lg p-2 text-left transition-colors hover:bg-gray-100 ${sessionId === activeSessionId
                                                ? "bg-gray-100"
                                                : ""
                                                }`}
                                            onClick={() => selectSession(sessionId)}
                                            disabled={loading || leadSubmitting}
                                        >
                                            <span className="block truncate text-xs font-medium text-gray-800">
                                                {session.title || sessionId || "Previous chat"}
                                            </span>
                                            <span className="mt-1 block truncate text-[11px] text-gray-500">
                                                {lastMessage}
                                            </span>
                                            <span className="mt-1 block text-[10px] text-gray-400">
                                                {sessionDate
                                                    ? new Date(sessionDate).toLocaleTimeString(
                                                        undefined,
                                                        { hour: "numeric", minute: "2-digit" }
                                                    )
                                                    : "Recent"}
                                            </span>
                                        </button>
                                    )
                                })
                            )}
                        </div>
                    </aside>
                </>
            )}

            <div
                className="flex h-14 shrink-0 items-center gap-2 px-3 text-white"
                style={{ backgroundColor: settings.primary_color }}
            >
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0 text-white hover:bg-white/15 hover:text-white"
                    onClick={() => setHistoryOpen(true)}
                    aria-label="Open chat history"
                    title="Chat history"
                >
                    <Menu className="size-4" />
                </Button>

                <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white">
                    {logoUrl ? (
                        <img
                            src={logoUrl}
                            alt=""
                            className="h-full w-full object-contain"
                        />
                    ) : (
                        <Bot
                            size={19}
                            style={{ color: settings.primary_color }}
                        />
                    )}
                </div>

                <div className="min-w-0 flex-1">
                    <h2 className="truncate text-sm font-bold leading-5">
                        {settings.header_title}
                    </h2>
                    <p className="truncate text-xs">I am here to help you</p>
                </div>

                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0 text-white hover:bg-white/15 hover:text-white"
                    onClick={startNewConversation}
                    aria-label="Refresh preview conversation"
                    title="Start a new chat"
                    disabled={loading || leadSubmitting}
                >
                    <RefreshCw className="size-4" />
                </Button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-3 pt-4 sm:px-5">
                {settings.show_disclaimer && (
                    <p className="mb-5 text-center text-[10px] leading-[15px] text-gray-500">
                        I&apos;m an AI agent. While I aim for accuracy, my responses may not
                        always be entirely correct or up-to-date.
                    </p>
                )}

                <div className="mb-4">
                    <p className="mb-1 ml-1 text-xs text-gray-700">
                        {settings.header_title}
                    </p>
                    <div className="inline-block max-w-[90%] break-words rounded-xl rounded-bl-none bg-[#f1f2f4] px-3 py-2 text-sm text-black">
                        {settings.welcome_message}
                    </div>
                </div>

                {error && (
                    <p
                        className="mb-3 rounded-md bg-red-50 px-3 py-2 text-xs text-red-600"
                        role="alert"
                    >
                        {error}
                    </p>
                )}

                <div className="space-y-3">
                    {messages.map((chatMessage, index) => (
                        <div
                            key={`${activeSessionId}-${index}`}
                            className={`flex ${chatMessage.role === "user"
                                ? "justify-end"
                                : "justify-start"
                                }`}
                        >
                            <div
                                className={`max-w-[85%] break-words rounded-xl px-3 py-2 text-sm ${chatMessage.role === "user"
                                    ? "rounded-br-none text-white"
                                    : "rounded-bl-none bg-[#f1f2f4] text-black"
                                    }`}
                                style={
                                    chatMessage.role === "user"
                                        ? { backgroundColor: settings.primary_color }
                                        : undefined
                                }
                            >
                                {chatMessage.role === "assistant" ? (
                                    <ReactMarkdown
                                        components={{
                                            p: ({ children }) => (
                                                <p className="break-words [&:not(:first-child)]:mt-2">
                                                    {children}
                                                </p>
                                            ),
                                            ul: ({ children }) => (
                                                <ul className="my-2 list-disc space-y-1 pl-5">
                                                    {children}
                                                </ul>
                                            ),
                                            ol: ({ children }) => (
                                                <ol className="my-2 list-decimal space-y-1 pl-5">
                                                    {children}
                                                </ol>
                                            ),
                                            li: ({ children }) => (
                                                <li className="break-words">{children}</li>
                                            ),
                                        }}
                                    >
                                        {formatChatMarkdown(chatMessage.content || "")}
                                    </ReactMarkdown>
                                ) : (
                                    chatMessage.content
                                )}
                            </div>
                        </div>
                    ))}
                    {showLeadForm && (!leadSubmitted || leadSuccessVisible) && (
                        <div className="max-w-[95%] rounded-xl rounded-bl-none bg-[#f1f2f4] p-3 text-black">
                            {leadSubmitted ? (
                                <p className="text-sm text-green-700" role="status">
                                    Thanks! Your details have been submitted.
                                </p>
                            ) : (
                                <form
                                    className="space-y-2.5"
                                    onSubmit={submitLead}
                                    noValidate
                                >
                                    <p className="text-sm font-semibold">Stay in touch</p>
                                    <div className="space-y-1">
                                        <Label htmlFor="lead-name" className="text-xs">
                                            Name
                                        </Label>
                                        <Input
                                            id="lead-name"
                                            autoComplete="name"
                                            value={leadForm.name}
                                            onChange={(event) =>
                                                updateLeadField("name", event.target.value)
                                            }
                                            required
                                            disabled={leadSubmitting}
                                            className="h-9 bg-white text-sm"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <Label htmlFor="lead-email" className="text-xs">
                                            Email
                                        </Label>
                                        <Input
                                            id="lead-email"
                                            type="email"
                                            autoComplete="email"
                                            value={leadForm.email}
                                            onChange={(event) =>
                                                updateLeadField("email", event.target.value)
                                            }
                                            required
                                            disabled={leadSubmitting}
                                            className="h-9 bg-white text-sm"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <Label htmlFor="lead-phone" className="text-xs">
                                            Phone
                                        </Label>
                                        <Input
                                            id="lead-phone"
                                            type="tel"
                                            autoComplete="tel"
                                            value={leadForm.phone}
                                            onChange={(event) =>
                                                updateLeadField("phone", event.target.value)
                                            }
                                            required
                                            disabled={leadSubmitting}
                                            className="h-9 bg-white text-sm"
                                        />
                                    </div>
                                    <div className="flex items-start gap-2 text-xs leading-4">
                                        <Checkbox
                                            id="lead-consent"
                                            checked={leadForm.consent}
                                            onCheckedChange={(checked) =>
                                                updateLeadField("consent", checked === true)
                                            }
                                            disabled={leadSubmitting}
                                            className="mt-0.5"
                                        />
                                        <Label
                                            htmlFor="lead-consent"
                                            className="font-normal leading-4"
                                        >
                                            I agree to be contacted about my request.
                                        </Label>
                                    </div>
                                    {leadError && (
                                        <p
                                            className="text-xs text-red-600"
                                            role="alert"
                                        >
                                            {leadError}
                                        </p>
                                    )}
                                    <Button
                                        type="submit"
                                        className="w-full text-white"
                                        style={{
                                            backgroundColor: settings.primary_color,
                                        }}
                                        disabled={leadSubmitting}
                                    >
                                        {leadSubmitting ? "Submitting..." : "Submit"}
                                    </Button>
                                </form>
                            )}
                        </div>
                    )}
                    {loading && (
                        <div className="flex justify-start">
                            <div className="rounded-xl rounded-bl-none bg-[#f1f2f4] px-3 py-2 text-xs text-gray-600">
                                Thinking...
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="shrink-0 px-3 pb-3 pt-2 sm:px-4">
                <div className="flex min-h-11 items-center gap-1 rounded-xl border border-gray-200 px-2">
                    <input
                        type="text"
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === "Enter") handleSend()
                        }}
                        placeholder={settings.input_placeholder}
                        disabled={loading || leadSubmitting}
                        className="min-w-0 flex-1 bg-transparent py-2 text-sm text-gray-800 outline-none placeholder:text-gray-500"
                    />
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className={`h-8 w-8 shrink-0 ${isListening ? "bg-muted" : ""
                            }`}
                        onClick={toggleVoiceInput}
                        aria-label={
                            isListening ? "Stop voice input" : "Start voice input"
                        }
                        aria-pressed={isListening}
                        title="Voice input"
                        disabled={loading || leadSubmitting}
                    >
                        <Mic
                            className="size-4"
                            style={{ color: settings.primary_color }}
                        />
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 shrink-0"
                        onClick={handleSend}
                        disabled={!message.trim() || loading}
                        aria-label="Send message"
                    >
                        <Send
                            className="size-4"
                            style={{ color: settings.primary_color }}
                        />
                    </Button>
                </div>
                {voiceError && (
                    <p className="px-1 pt-1 text-[10px] text-destructive" role="status">
                        {voiceError}
                    </p>
                )}

                {settings.show_powered_by && (
                    <p className="mt-3 text-center text-xs text-black">
                        Powered by <a href="https://crushaderstech.com" target="_blank" rel="noopener noreferrer">
                            <strong>CrushadersIQ</strong>
                        </a>
                    </p>
                )}
            </div>
        </div>
    )
}
