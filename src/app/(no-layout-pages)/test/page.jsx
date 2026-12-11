
"use client";

import { useMemo, useState } from "react";
import {
    Code2,
    Copy,
    Check,
    Globe,
    Puzzle,
    ExternalLink,
    Info,
    CheckCircle2,
} from "lucide-react";

export default function EmbedPage() {
    const [copied, setCopied] = useState(false);

    const apiUrl = (
        process.env.NEXT_PUBLIC_API_BASE_URL ||
        "https://api.testctsl.in"
    ).replace(/\/+$/, "");

    const chatbotId = "crushaders-main";

    const embedCode = useMemo(
        () =>
            `<script
  src="${apiUrl}/static/widget/chat-widget.js"
  data-chatbot-id="${chatbotId}"
  data-widget-path="/widget/frame"
  defer
></script>`,
        [apiUrl]
    );

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(embedCode);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            alert("Unable to copy. Please copy the code manually.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50/70 p-5 md:p-8">
            <div className="mx-auto max-w-5xl space-y-7">

                {/* Header */}
                <div>
                    <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
                        <Puzzle size={16} />
                        <span>Chatbot</span>
                        <span>/</span>
                        <span className="text-gray-900">Embed</span>
                    </div>

                    <h1 className="text-2xl font-semibold text-gray-900">
                        Install your chatbot
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Add your AI chatbot to any website using a simple
                        JavaScript embed code.
                    </p>
                </div>

                {/* Status */}
                <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
                    <CheckCircle2 className="mt-0.5 text-green-600" size={20} />
                    <div>
                        <p className="text-sm font-medium text-green-900">
                            Your chatbot is ready to install
                        </p>
                        <p className="mt-1 text-xs text-green-700">
                            Your saved appearance settings will load
                            automatically when the widget starts.
                        </p>
                    </div>
                </div>

                {/* Embed Code */}
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-blue-50 p-2">
                                <Code2 className="text-blue-600" size={20} />
                            </div>
                            <div>
                                <h2 className="font-semibold text-gray-900">
                                    Website embed code
                                </h2>
                                <p className="mt-1 text-xs text-gray-500">
                                    Copy and paste this code into your website.
                                </p>
                            </div>
                        </div>

                        <span className="rounded-md bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600">
                            JavaScript
                        </span>
                    </div>

                    <div className="p-5">
                        <div className="overflow-x-auto rounded-lg bg-[#111827] p-5">
                            <pre className="whitespace-pre-wrap break-all text-sm leading-7 text-green-300">
                                <code>{embedCode}</code>
                            </pre>
                        </div>

                        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-xs text-gray-500">
                                Paste before the closing &lt;/body&gt; tag.
                            </p>

                            <button
                                onClick={handleCopy}
                                className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition ${copied
                                    ? "bg-green-600 text-white"
                                    : "bg-gray-900 text-white hover:bg-gray-800"
                                    }`}
                            >
                                {copied ? (
                                    <>
                                        <Check size={16} />
                                        Copied!
                                    </>
                                ) : (
                                    <>
                                        <Copy size={16} />
                                        Copy embed code
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Installation Guide */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <h2 className="text-base font-semibold text-gray-900">
                        How to install
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Follow these three simple steps to add your chatbot.
                    </p>

                    <div className="mt-6 space-y-6">
                        {[
                            {
                                number: "01",
                                title: "Copy the embed code",
                                description:
                                    "Click the Copy embed code button above.",
                            },
                            {
                                number: "02",
                                title: "Open your website",
                                description:
                                    "Open your website's HTML file or website editor.",
                            },
                            {
                                number: "03",
                                title: "Paste and publish",
                                description:
                                    "Paste the code just before the closing body tag and publish your website.",
                            },
                        ].map((step) => (
                            <div key={step.number} className="flex gap-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-600">
                                    {step.number}
                                </div>
                                <div>
                                    <h3 className="text-sm font-medium text-gray-900">
                                        {step.title}
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Dynamic Configuration Info */}
                <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-5">
                    <div className="flex items-start gap-3">
                        <Info className="mt-0.5 text-blue-600" size={19} />
                        <div>
                            <h3 className="text-sm font-semibold text-gray-900">
                                Automatic configuration updates
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-gray-600">
                                You don't need to update the embed code when
                                changing your chatbot's color, logo, position,
                                welcome message or other appearance settings.
                                The widget retrieves the latest saved
                                configuration from your backend.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Supported Website Platforms */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <h2 className="text-sm font-semibold text-gray-900">
                        Compatible with your website
                    </h2>

                    <div className="mt-4 flex flex-wrap gap-2">
                        {["WordPress", "Shopify", "HTML", "Next.js", "React", "Other websites"].map(
                            (platform) => (
                                <span
                                    key={platform}
                                    className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-medium text-gray-600"
                                >
                                    {platform}
                                </span>
                            )
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Globe size={14} />
                    Your chatbot is served securely through your configured API domain.
                </div>
            </div>
        </div>
    );
}
