
"use client";

import { useEffect, useState } from "react";

const API_URL = (
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"
).replace(/\/$/, "");

export default function TestCompanyConfig() {
    const [companyName, setCompanyName] = useState("");
    const [logoUrl, setLogoUrl] = useState("");
    const [agentName, setAgentName] = useState("");
    const [systemPrompt, setSystemPrompt] = useState("");

    // Fallback configuration
    const [fallbackMessage, setFallbackMessage] = useState("");
    const [supportEmail, setSupportEmail] = useState("");
    const [supportPhone, setSupportPhone] = useState("");

    const [updatedAt, setUpdatedAt] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const fetchConfig = async () => {
        try {
            setLoading(true);
            setMessage("");

            const res = await fetch(
                `${API_URL}/api/admin/company-configuration`
            );

            if (!res.ok) {
                throw new Error("Failed to fetch configuration");
            }

            const data = await res.json();
            const settings = data.settings || {};

            setCompanyName(settings.company_name || "");
            setLogoUrl(settings.logo_url || "");
            setAgentName(settings.agent_name || "");
            setSystemPrompt(settings.system_prompt || "");

            // Load fallback settings
            setFallbackMessage(settings.fallback_message || "");
            setSupportEmail(settings.support_email || "");
            setSupportPhone(settings.support_phone || "");

            setUpdatedAt(data.updated_at || "");
            setMessage("Configuration loaded successfully");
        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    const saveConfig = async () => {
        try {
            setLoading(true);
            setMessage("");

            const res = await fetch(
                `${API_URL}/api/admin/company-configuration`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        settings: {
                            company_name: companyName,
                            logo_url: logoUrl || null,
                            agent_name: agentName,
                            system_prompt: systemPrompt,

                            // Save fallback settings
                            fallback_message: fallbackMessage,
                            support_email: supportEmail,
                            support_phone: supportPhone,
                        },
                    }),
                }
            );

            if (!res.ok) {
                const errorData = await res.json().catch(() => null);
                throw new Error(
                    errorData?.detail || "Failed to save configuration"
                );
            }

            await fetchConfig();
            setMessage("Configuration saved successfully!");
        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchConfig();
    }, []);

    return (
        <div className="max-w-2xl mx-auto p-8 space-y-5">
            <h1 className="text-2xl font-bold">
                Company Configuration
            </h1>

            {/* Company Name */}
            <div>
                <label className="block mb-2 font-medium">
                    Company Name
                </label>
                <input
                    className="w-full border rounded-md p-3 text-black"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Enter company name"
                />
            </div>

            {/* Agent Name */}
            <div>
                <label className="block mb-2 font-medium">
                    Agent Name
                </label>
                <input
                    className="w-full border rounded-md p-3 text-black"
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    placeholder="Enter agent name (e.g. Nova)"
                />
            </div>

            {/* Logo URL */}
            <div>
                <label className="block mb-2 font-medium">
                    Logo URL
                </label>
                <input
                    className="w-full border rounded-md p-3 text-black"
                    value={logoUrl}
                    onChange={(e) => setLogoUrl(e.target.value)}
                    placeholder="Enter logo URL"
                />
            </div>

            {/* Logo Preview */}
            {logoUrl && (
                <div>
                    <p className="text-sm mb-2">Logo Preview</p>
                    <img
                        src={logoUrl}
                        alt="Company logo"
                        className="h-16 object-contain"
                    />
                </div>
            )}

            {/* System Prompt */}
            <div>
                <label className="block mb-2 font-medium">
                    System Prompt
                </label>
                <textarea
                    className="w-full border rounded-md p-3 text-black min-h-48"
                    value={systemPrompt}
                    onChange={(e) => setSystemPrompt(e.target.value)}
                    placeholder="Enter custom system prompt..."
                    maxLength={12000}
                />
                <p className="text-sm text-gray-500 mt-1">
                    {systemPrompt.length}/12000 characters
                </p>
            </div>

            {/* Fallback Configuration */}
            <div className="border-t pt-5 space-y-5">
                <h2 className="text-xl font-semibold">
                    Fallback Configuration
                </h2>

                {/* Fallback Message */}
                <div>
                    <label className="block mb-2 font-medium">
                        Fallback Message
                    </label>
                    <textarea
                        className="w-full border rounded-md p-3 text-black min-h-24"
                        value={fallbackMessage}
                        onChange={(e) => setFallbackMessage(e.target.value)}
                        placeholder="Enter the message shown when the AI cannot answer..."
                    />
                </div>

                {/* Support Email */}
                <div>
                    <label className="block mb-2 font-medium">
                        Support Email
                    </label>
                    <input
                        type="email"
                        className="w-full border rounded-md p-3 text-black"
                        value={supportEmail}
                        onChange={(e) => setSupportEmail(e.target.value)}
                        placeholder="Enter support email"
                    />
                </div>

                {/* Support Phone */}
                <div>
                    <label className="block mb-2 font-medium">
                        Support Phone
                    </label>
                    <input
                        type="text"
                        className="w-full border rounded-md p-3 text-black"
                        value={supportPhone}
                        onChange={(e) => setSupportPhone(e.target.value)}
                        placeholder="Enter support phone number"
                    />
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
                <button
                    onClick={fetchConfig}
                    disabled={loading}
                    className="bg-gray-600 text-white px-4 py-2 rounded disabled:opacity-50"
                >
                    Load
                </button>

                <button
                    onClick={saveConfig}
                    disabled={loading}
                    className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
                >
                    {loading ? "Please wait..." : "Save Configuration"}
                </button>
            </div>

            {/* Status Message */}
            {message && (
                <p className="text-sm">
                    {message}
                </p>
            )}

            {/* Last Updated */}
            {updatedAt && (
                <p className="text-sm text-gray-500">
                    Last Updated: {updatedAt}
                </p>
            )}
        </div>
    );
}
