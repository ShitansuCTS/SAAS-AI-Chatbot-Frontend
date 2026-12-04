
"use client";

import { useCallback, useEffect, useState } from "react";

const API_URL = (
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"
).replace(/\/$/, "");

export default function KnowledgeSourcesPage() {
    const [url, setUrl] = useState("");
    const [file, setFile] = useState(null);
    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");

    const [sources, setSources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [crawling, setCrawling] = useState(false);
    const [savingQA, setSavingQA] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Load all saved sources
    const loadSources = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const response = await fetch(`${API_URL}/api/admin/sources`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || "Could not load sources.");
            }

            setSources(data);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Could not load sources."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadSources();
    }, [loadSources]);

    // Website crawling
    async function handleWebsiteSubmit(event) {
        event.preventDefault();
        setError("");
        setSuccess("");
        setCrawling(true);

        try {
            const response = await fetch(
                `${API_URL}/api/admin/sources/websites`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        url,
                        max_pages: 10,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || "Website crawl failed.");
            }

            setSuccess(
                `Website crawled successfully. Pages: ${data.pages_crawled}; chunks: ${data.chunks_stored}.`
            );

            setUrl("");
            await loadSources();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Website crawl failed."
            );
        } finally {
            setCrawling(false);
        }
    }

    // Document upload
    async function handleDocumentUpload(event) {
        event.preventDefault();
        setError("");
        setSuccess("");

        if (!file) {
            setError("Please select a PDF or TXT file.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        setUploading(true);

        try {
            const response = await fetch(
                `${API_URL}/api/upload-document`,
                {
                    method: "POST",
                    body: formData,
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || "Document upload failed.");
            }

            setSuccess(`Document uploaded successfully: ${data.filename}`);
            setFile(null);
            event.currentTarget.reset();

            await loadSources();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Document upload failed."
            );
        } finally {
            setUploading(false);
        }
    }

    // Manual Q&A submission
    async function handleQASubmit(event) {
        event.preventDefault();
        setError("");
        setSuccess("");
        setSavingQA(true);

        try {
            const response = await fetch(
                `${API_URL}/api/admin/sources/qa`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        question,
                        answer,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || "Could not save the Q&A.");
            }

            setSuccess(
                `Q&A saved successfully. Chunks: ${data.chunks_stored}.`
            );

            setQuestion("");
            setAnswer("");

            await loadSources();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Could not save the Q&A."
            );
        } finally {
            setSavingQA(false);
        }
    }

    // Delete source
    async function handleDeleteSource(source) {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${source.name}"?\n\nThis will permanently remove the source and its associated Qdrant chunks.`
        );

        if (!confirmed) return;

        setError("");
        setSuccess("");
        setDeletingId(source.id);

        try {
            const response = await fetch(
                `${API_URL}/api/admin/sources/${encodeURIComponent(source.id)}`,
                {
                    method: "DELETE",
                }
            );

            // Successful deletion returns 204 No Content
            if (response.status === 204) {
                setSources((previousSources) =>
                    previousSources.filter(
                        (item) => item.id !== source.id
                    )
                );

                setSuccess(`"${source.name}" deleted successfully.`);
                return;
            }

            // Handle API errors
            let data = {};

            try {
                data = await response.json();
            } catch {
                // Response may not contain JSON
            }

            if (response.status === 409) {
                throw new Error(
                    data.detail ||
                    "This source is still being processed. Please try again later."
                );
            }

            throw new Error(
                data.detail || `Failed to delete source (${response.status}).`
            );
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Could not delete the source."
            );
        } finally {
            setDeletingId(null);
        }
    }

    return (
        <main className="space-y-8 p-6">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold">
                    Knowledge Sources
                </h1>

                <p className="mt-1 text-sm text-muted-foreground">
                    Add website content, documents, and custom Q&A to your chatbot.
                </p>
            </div>

            {/* Error Message */}
            {error && (
                <div
                    role="alert"
                    className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700"
                >
                    {error}
                </div>
            )}

            {/* Success Message */}
            {success && (
                <div
                    role="status"
                    className="rounded-lg border border-green-300 bg-green-50 p-3 text-sm text-green-700"
                >
                    {success}
                </div>
            )}

            {/* Source Creation Forms */}
            <div className="grid gap-6 lg:grid-cols-3">

                {/* Website Crawling */}
                <section className="rounded-xl border bg-card p-5">
                    <h2 className="mb-2 text-lg font-semibold">
                        Website Crawling
                    </h2>

                    <p className="mb-4 text-sm text-muted-foreground">
                        Crawl a public website and add its content to your chatbot.
                    </p>

                    <form
                        onSubmit={handleWebsiteSubmit}
                        className="space-y-4"
                    >
                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Website URL
                            </label>

                            <input
                                type="url"
                                value={url}
                                onChange={(event) =>
                                    setUrl(event.target.value)
                                }
                                placeholder="https://example.com"
                                required
                                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={crawling}
                            className="w-full rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
                        >
                            {crawling ? "Crawling..." : "Crawl Website"}
                        </button>
                    </form>
                </section>

                {/* Document Upload */}
                <section className="rounded-xl border bg-card p-5">
                    <h2 className="mb-2 text-lg font-semibold">
                        Document Upload
                    </h2>

                    <p className="mb-4 text-sm text-muted-foreground">
                        Upload PDF or TXT files as chatbot knowledge.
                    </p>

                    <form
                        onSubmit={handleDocumentUpload}
                        className="space-y-4"
                    >
                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Select Document
                            </label>

                            <input
                                type="file"
                                accept=".pdf,.txt,application/pdf,text/plain"
                                onChange={(event) =>
                                    setFile(event.target.files?.[0] || null)
                                }
                                className="w-full text-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={uploading || !file}
                            className="w-full rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
                        >
                            {uploading ? "Uploading..." : "Upload Document"}
                        </button>
                    </form>
                </section>

                {/* Manual Q&A */}
                <section className="rounded-xl border bg-card p-5">
                    <h2 className="mb-2 text-lg font-semibold">
                        Manual Q&A
                    </h2>

                    <p className="mb-4 text-sm text-muted-foreground">
                        Add custom questions and answers for your chatbot.
                    </p>

                    <form
                        onSubmit={handleQASubmit}
                        className="space-y-4"
                    >
                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Question
                            </label>

                            <textarea
                                value={question}
                                onChange={(event) =>
                                    setQuestion(event.target.value)
                                }
                                placeholder="Enter your question"
                                maxLength={500}
                                required
                                rows={3}
                                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Answer
                            </label>

                            <textarea
                                value={answer}
                                onChange={(event) =>
                                    setAnswer(event.target.value)
                                }
                                placeholder="Enter your answer"
                                maxLength={10000}
                                required
                                rows={3}
                                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={savingQA}
                            className="w-full rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
                        >
                            {savingQA ? "Saving..." : "Add Q&A"}
                        </button>
                    </form>
                </section>
            </div>

            {/* Saved Sources */}
            <section className="rounded-xl border bg-card p-5">

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-lg font-semibold">
                            Saved Sources
                        </h2>

                        <p className="text-sm text-muted-foreground">
                            Manage all your chatbot knowledge sources.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={loadSources}
                        disabled={loading}
                        className="rounded-lg border px-4 py-2 text-sm font-medium disabled:opacity-50"
                    >
                        {loading ? "Refreshing..." : "Refresh"}
                    </button>
                </div>

                {loading ? (
                    <p className="text-sm text-muted-foreground">
                        Loading sources...
                    </p>
                ) : sources.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        No sources added yet.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b text-muted-foreground">
                                    <th className="p-3">Source Name</th>
                                    <th className="p-3">Type</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Chunks</th>
                                    <th className="p-3 text-right">Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {sources.map((source) => (
                                    <tr
                                        key={source.id}
                                        className="border-b last:border-0"
                                    >
                                        <td className="p-3 font-medium">
                                            {source.name}

                                            {source.error_message && (
                                                <p className="mt-1 text-xs text-red-600">
                                                    {source.error_message}
                                                </p>
                                            )}
                                        </td>

                                        <td className="p-3">
                                            {source.source_type}
                                        </td>

                                        <td className="p-3">
                                            <span className="rounded-full border px-2 py-1 text-xs">
                                                {source.status}
                                            </span>
                                        </td>

                                        <td className="p-3">
                                            {source.chunks_stored}
                                        </td>

                                        <td className="p-3 text-right">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleDeleteSource(source)
                                                }
                                                disabled={
                                                    deletingId === source.id ||
                                                    source.status === "deleting"
                                                }
                                                className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                {deletingId === source.id
                                                    ? "Deleting..."
                                                    : source.status === "deleting"
                                                        ? "Deleting..."
                                                        : "Delete"}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </main>
    );
}
