
"use client";

import { useState, useRef, useEffect } from "react";
import {
    Bot,
    Send,
    Plus,
    User,
    Loader2,
    MessageSquare,
    Sparkles,
    X,
} from "lucide-react";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    ChatWidgetPreview,
    DEFAULT_WIDGET_SETTINGS,
} from "@/components/settings/appearance/appearanceSetting";

const API_URL = "http://localhost:8000/api/chat";
const CONFIG_API_URL = (
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"
).replace(/\/$/, "");

export default function Preview() {
    const [messages, setMessages] = useState([]);
    const [question, setQuestion] = useState("");
    const [sessionId, setSessionId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [conversationHistory, setConversationHistory] = useState([]);
    const [widgetSettings, setWidgetSettings] = useState({
        ...DEFAULT_WIDGET_SETTINGS,
    });
    const [widgetLogoUrl, setWidgetLogoUrl] = useState("");
    const [companyName, setCompanyName] = useState("Your Website");
    const [widgetSettingsLoading, setWidgetSettingsLoading] = useState(true);
    const [widgetSettingsError, setWidgetSettingsError] = useState("");
    const [websiteWidgetOpen, setWebsiteWidgetOpen] = useState(false);

    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages, loading]);

    useEffect(() => {
        const controller = new AbortController();

        const fetchWidgetSettings = async () => {
            try {
                setWidgetSettingsLoading(true);
                setWidgetSettingsError("");

                const response = await fetch(
                    `${CONFIG_API_URL}/api/admin/company-configuration`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Unable to load saved appearance settings.");
                }

                const data = await response.json();
                setWidgetSettings({
                    ...DEFAULT_WIDGET_SETTINGS,
                    ...(data.settings?.widget || {}),
                });
                setWidgetLogoUrl(data.settings?.logo_url || "");
                setCompanyName(data.settings?.company_name || "Your Website");
            } catch (requestError) {
                if (requestError.name !== "AbortError") {
                    setWidgetSettingsError(requestError.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setWidgetSettingsLoading(false);
                }
            }
        };

        fetchWidgetSettings();
        return () => controller.abort();
    }, []);

    useEffect(() => {
        if (!sessionId || messages.length === 0) return;

        const firstUserMessage = messages.find(
            (message) => message.role === "user"
        )?.content;
        const historyEntry = {
            id: sessionId,
            title: firstUserMessage?.slice(0, 40) || "Chat session",
            messages,
            updatedAt: Date.now(),
        };

        setConversationHistory((previousHistory) => [
            historyEntry,
            ...previousHistory.filter((session) => session.id !== sessionId),
        ]);
    }, [messages, sessionId]);

    const startNewChat = (focusPlaygroundInput = true) => {
        setMessages([]);
        setSessionId(null);
        setError("");
        if (focusPlaygroundInput) {
            setQuestion("");
            inputRef.current?.focus();
        }
    };


    const sendChatMessage = async (trimmedQuestion, focusPlaygroundInput = false) => {
        if (!trimmedQuestion || loading) return;

        setError("");

        setMessages((prev) => [
            ...prev,
            {
                role: "user",
                content: trimmedQuestion,
            },
        ]);

        setLoading(true);

        // Generate a session ID for the first message
        const activeSessionId = sessionId || crypto.randomUUID();

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    question: trimmedQuestion,
                    session_id: activeSessionId,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.detail?.[0]?.msg ||
                    data.detail ||
                    "Something went wrong. Please try again."
                );
            }

            // Save the backend session ID
            setSessionId(data.session_id);

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: data.answer,
                    showLeadForm: data.show_lead_form,
                },
            ]);
        } catch (err) {
            setError(
                err.message || "Unable to connect to the chatbot."
            );
        } finally {
            setLoading(false);
            if (focusPlaygroundInput) {
                inputRef.current?.focus();
            }
        }
    };

    const sendMessage = async (event) => {
        event.preventDefault();
        const trimmedQuestion = question.trim();

        if (!trimmedQuestion || loading) return;

        setQuestion("");
        await sendChatMessage(trimmedQuestion, true);
    };

    const selectChatHistory = (session) => {
        setMessages(session.messages);
        setSessionId(session.id);
        setQuestion("");
        setError("");
    };

    return (
        <>
 

            <div className="min-h-screen bg-[#f8f7fc] text-[#17152b]">
                {/* Header */}
                <header className="border-none">
                    <div className="mx-auto max-w-screen-xl px-8 py-5">
                        <nav className="flex items-center justify-between">
                            <h3
                                id="client-brand-name"
                                className="text-2xl font-bold"
                            >
                                {companyName}
                            </h3>

                            <a href="https://www.thinkstack.ai/">
                                <img
                                    src="https://www.thinkstack.ai/assets/images/thinkstack-logo.svg"
                                    className="w-32 md:w-36"
                                    alt="Crushaders Logo"
                                />
                            </a>
                        </nav>
                    </div>
                </header>

                {/* Main */}
                <main>
                    <section>
                        <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-screen-xl flex-col items-center justify-center px-8 text-center">
                            <h1 className="flex w-full flex-col text-4xl font-bold leading-tight md:w-3/4 lg:text-6xl">
                                We just built a custom chatbot for your website{" "}
                                <span
                                    id="client-brand-site"
                                    className="bg-gradient-to-r from-purple-600 via-sky-500 to-blue-600 bg-clip-text text-transparent"
                                >
                                    {companyName}
                                </span>
                            </h1>

                            <div className="relative mt-16 flex flex-col items-start">
                                <p className="relative left-[-3rem] rounded-md bg-white px-3 py-2 text-sm shadow-md md:left-[-4rem]">
                                    Try your{" "}
                                    <span
                                        id="client-bot-name"
                                        className="font-semibold"
                                    >
                                        {companyName}
                                    </span>{" "}
                                    bot
                                </p>

                                <img
                                    src="https://www.thinkstack.ai/assets/images/arrow.svg"
                                    className="hidden w-full max-w-[360px] md:flex"
                                    alt="Arrow pointing to chatbot"
                                />

                                <img
                                    src="https://www.thinkstack.ai/assets/images/arrow-mobile.svg"
                                    className="flex w-32 md:hidden"
                                    alt="Arrow pointing to chatbot"
                                />
                            </div>
                        </div>
                    </section>
                </main>
                <div
                    aria-hidden={!websiteWidgetOpen}
                    className={`absolute bottom-[76px] z-20 w-[min(340px,calc(100%_-_1.5rem))] ${websiteWidgetOpen
                        ? "visible"
                        : "invisible pointer-events-none"
                        } ${widgetSettings.position === "left"
                            ? "left-3"
                            : "right-3"
                        }`}
                >
                    <ChatWidgetPreview
                        settings={widgetSettings}
                        logoUrl={widgetLogoUrl}
                        messages={messages}
                        loading={loading}
                        error={error}
                        onSendMessage={sendChatMessage}
                        onStartNewConversation={() => startNewChat(false)}
                        historySessions={conversationHistory}
                        activeSessionId={sessionId}
                        onSelectHistorySession={selectChatHistory}
                        size="large"
                        isOpen={websiteWidgetOpen}
                    />
                </div>

                <Button
                    type="button"
                    size="icon"
                    className={`absolute bottom-4 h-12 w-12 rounded-full text-white shadow-lg ${widgetSettings.position === "left"
                        ? "left-4"
                        : "right-4"
                        }`}
                    style={{
                        backgroundColor: widgetSettings.primary_color,
                    }}
                    onClick={() => setWebsiteWidgetOpen((open) => !open)}
                    aria-label={
                        websiteWidgetOpen
                            ? "Close chatbot preview"
                            : "Open chatbot preview"
                    }
                    aria-expanded={websiteWidgetOpen}
                >
                    {websiteWidgetOpen ? (
                        <X className="size-5" />
                    ) : (
                        <MessageSquare className="size-5" />
                    )}
                </Button>
            </div>
        </>
    );
}
