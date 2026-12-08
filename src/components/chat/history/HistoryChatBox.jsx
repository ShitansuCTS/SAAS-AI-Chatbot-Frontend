"use client"

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
    Search, Menu, Phone, Video, Paperclip, Mic, Send,
    Users,
    ListFilter, MessageSquareLock,
    Heart, UsersRound, PhoneOff,
    FileCheckCorner,
    Globe
} from 'lucide-react';
import { formatDistanceToNowStrict } from "date-fns";
import ReactMarkdown from "react-markdown";
import { GlobalLoader } from "@/components/ui/global-loader"

const API_URL = (
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"
).replace(/\/$/, "");

export default function HistoryChatBox() {
    const [collapsed, setCollapsed] = useState(false);

    // Function for the Histoiry
    const [sessions, setSessions] = useState([]);
    const [selectedSession, setSelectedSession] = useState(null);
    const [messages, setMessages] = useState([]);

    const [loadingSessions, setLoadingSessions] = useState(true);
    const [loadingMessages, setLoadingMessages] = useState(false);
    const [error, setError] = useState("");
    const [messageError, setMessageError] = useState("");
    const [search, setSearch] = useState("");

    const [offset, setOffset] = useState(0);
    const limit = 50;

    // Fetch all sessions
    const fetchAllSessions = async (currentOffset = 0) => {
        try {
            setLoadingSessions(true);
            setError("");

            const response = await fetch(
                `${API_URL}/api/chat/sessions?limit=${limit}&offset=${currentOffset}`
            );

            if (!response.ok) {
                throw new Error("Failed to fetch sessions");
            }

            const data = await response.json();

            const sessionList = Array.isArray(data)
                ? data
                : data.sessions || [];

            if (!Array.isArray(sessionList)) {
                throw new Error("Invalid sessions response");
            }

            if (currentOffset === 0) {
                setSessions(sessionList);
            } else {
                setSessions((prev) => [...prev, ...sessionList]);
            }
            setOffset(currentOffset);
        } catch (error) {
            setError(error.message);
            console.error(error);
        } finally {
            setLoadingSessions(false);
        }
    };

    useEffect(() => {
        fetchAllSessions();
    }, []);

    useEffect(() => {
        if (!selectedSession) {
            setMessages([]);
            setLoadingMessages(false);
            return;
        }

        const controller = new AbortController();

        const fetchSessionDetails = async () => {
            setLoadingMessages(true);
            setMessages([]);
            setMessageError("");

            try {
                const response = await fetch(
                    `${API_URL}/api/chat/sessions/${encodeURIComponent(selectedSession)}`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch conversation");
                }

                const data = await response.json();
                const conversationMessages = Array.isArray(data)
                    ? data
                    : data.messages || [];

                if (!Array.isArray(conversationMessages)) {
                    throw new Error("Invalid conversation response");
                }

                setMessages(conversationMessages);
            } catch (error) {
                if (error.name !== "AbortError") {
                    setMessageError(error.message);
                    console.error(error);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoadingMessages(false);
                }
            }
        };

        fetchSessionDetails();

        return () => controller.abort();
    }, [selectedSession]);

    const handleSessionClick = (sessionId) => {
        setSelectedSession(sessionId);
        setCollapsed(false);
    };

    const filteredSessions = sessions.filter((session) =>
        `${session.session_id || ""} ${session.title || ""} ${session.last_message || session.latest_message || ""}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const formatSessionTime = (date) => {
        if (!date) return "";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) return "";

        return formatDistanceToNowStrict(parsedDate, { addSuffix: true });
    };

    const formatMessageTime = (date) => {
        if (!date) return "";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) return "";

        return parsedDate.toLocaleString();
    };

    const getQuestion = (message) =>
        message.question || message.user_message || "";

    const getAnswer = (message) =>
        message.answer || message.assistant_message || "";

    const formatAnswerMarkdown = (answer) =>
        answer.replace(/[ \t]+-[ \t]+(?=\*\*[^*\n]+:\*\*)/g, "\n- ");

    const handleSessionsScroll = (event) => {
        const viewport = event.target;
        const isNearBottom =
            viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight < 100;

        if (isNearBottom && !loadingSessions && sessions.length >= offset + limit) {
            fetchAllSessions(offset + limit);
        }
    };





    return (
        <div className={`flex h-[600px] bg-background border border-border rounded-xl overflow-hidden relative shadow`}>
            {/* Sidebar */}
            <div className={`absolute left-0 top-0 w-80 h-full bg-background border-r border-border flex flex-col transform transition-transform duration-200 ease-in-out ${collapsed ? 'translate-x-0 z-50' : '-translate-x-full'} lg:relative lg:translate-x-0 lg:flex lg:z-auto`}>
                {/* Header */}
                <div className="p-6 border-b border-border">
                    {/* Profile Section */}
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2 flex-1">
                            <div className="relative">
                                <Avatar className="h-10 w-10">
                                    <AvatarImage src="https://avatars.githubusercontent.com/u/6880091?v=4" alt="profile" />
                                    <AvatarFallback>AM</AvatarFallback>
                                </Avatar>
                                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <h6 className="font-semibold text-sm truncate mb-0">Alex Martin</h6>
                                <p className="text-xs text-muted-foreground mb-0">Online</p>
                            </div>
                        </div>

                        {/* Filter Dropdown */}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="rounded-full h-10 w-10"
                                >
                                    <ListFilter className='size-5' />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-40 rounded-xl p-2">
                                <DropdownMenuLabel>Filter chats by</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="flex items-center gap-2">
                                    <MessageSquareLock /> Unread
                                </DropdownMenuItem>
                                <DropdownMenuItem className="flex items-center gap-2">
                                    <Heart /> Favorites
                                </DropdownMenuItem>
                                <DropdownMenuItem className="flex items-center gap-2">
                                    <UsersRound /> Contacts
                                </DropdownMenuItem>
                                <DropdownMenuItem className="flex items-center gap-2">
                                    <PhoneOff /> Non-contacts
                                </DropdownMenuItem>
                                <DropdownMenuItem className="flex items-center gap-2">
                                    <Users /> Groups
                                </DropdownMenuItem>
                                <DropdownMenuItem className="flex items-center gap-2">
                                    <FileCheckCorner /> Drafts
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>

                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="text"
                            placeholder="Search chat"
                            className="pl-10 rounded-full"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </div>
                </div>

                {/* Chat List */}
                <ScrollArea className="flex-1" onScrollCapture={handleSessionsScroll}>
                    <div className="space-y-1 p-2 h-64">
                        {loadingSessions && sessions.length === 0 && (
                            <p className="p-4 text-center text-sm text-muted-foreground">
                                Loading conversations...
                            </p>
                        )}
                        {error && (
                            <p className="p-4 text-sm text-destructive">
                                {error}
                            </p>
                        )}
                        {!loadingSessions && !error && filteredSessions.length === 0 && (
                            <p className="p-4 text-center text-sm text-muted-foreground">
                                No conversations found.
                            </p>
                        )}
                        {filteredSessions.map((session, index) => {
                            const time = formatSessionTime(
                                session.last_activity || session.last_message_at || session.updated_at
                            );

                            return (
                                <div
                                    key={session.session_id || index}
                                    className="flex items-center gap-2 p-2 rounded-lg hover:bg-accent cursor-pointer transition-colors"
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => handleSessionClick(session.session_id)}
                                    onKeyDown={(event) => {
                                        if (event.key === "Enter" || event.key === " ") {
                                            event.preventDefault();
                                            handleSessionClick(session.session_id);
                                        }
                                    }}
                                >
                                    <Avatar className="h-9 w-9 flex-shrink-0">
                                        <AvatarFallback className="bg-black text-white"> <Globe className="h-5 w-5" /></AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between">
                                            <h6 className="font-semibold text-md truncate">
                                                visitor{session.session_id?.slice(0, 8)}
                                            </h6>

                                            {time && (
                                                <span className="text-xs text-muted-foreground ml-1">
                                                    {time}
                                                </span>
                                            )}
                                        </div>
                                        {/* <small className="text-sm text-muted-foreground truncate block">{session.session_id}</small> */}
                                        <small className="text-xs text-muted-foreground truncate block">
                                            {session.last_question?.split(" ").slice(0, 4).join(" ")}...
                                        </small>
                                        {/* <small className="text-sm text-muted-foreground truncate block">{session.message_count} messages</small> */}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </ScrollArea>
            </div>

            {/* Chat Content */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between border-b h-[70px] px-6 py-4">
                    <div className="flex items-center gap-3 flex-1">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="lg:hidden rounded-full h-10 w-10 p-0 overflow-hidden"
                            onClick={() => setCollapsed(!collapsed)}
                        >
                            <Menu className='size-5' />
                        </Button>

                        <div className="flex items-center gap-3 flex-1">
                            <Avatar className="h-10 w-10">
                                <AvatarFallback className="bg-black text-white">
                                    <Globe className="h-5 w-5" />
                                </AvatarFallback>
                            </Avatar>
                            <div className="hidden sm:block space-y-0">
                                <h5 className="font-semibold text-md">
                                    {selectedSession
                                        ? sessions.find((session) => session.session_id === selectedSession)?.title
                                        || `visitor${selectedSession.slice(0, 8)}`
                                        : "Select a conversation"}
                                </h5>
                                <p className="text-xs text-muted-foreground">
                                    {selectedSession ? "Conversation history" : ""}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="rounded-full h-10 w-10">
                            <Video className='size-5' />
                        </Button>
                        <Button variant="ghost" size="icon" className="rounded-full h-10 w-10">
                            <Phone className='size-5' />
                        </Button>
                        <Button variant="ghost" size="icon" className="rounded-full h-10 w-10">
                            <Search className='size-5' />
                        </Button>
                    </div>
                </div>

                {/* Messages */}
                <ScrollArea className="flex-1 p-6 bg-muted/50">
                    <div className="space-y-6 w-full h-88">
                        {loadingMessages && (
                            <p className="text-center text-sm text-muted-foreground">
                                Loading conversation...
                            </p>
                        )}
                        {messageError && (
                            <p className="text-center text-sm text-destructive">
                                {messageError}
                            </p>
                        )}
                        {!selectedSession && !loadingMessages && (
                            <p className="text-center text-sm text-muted-foreground">
                                Select a conversation to view its messages.
                            </p>
                        )}
                        {selectedSession && !loadingMessages && !messageError && messages.length === 0 && (
                            <p className="text-center text-sm text-muted-foreground">
                                No messages found for this conversation.
                            </p>
                        )}
                        {!loadingMessages && messages.map((message, index) => (
                            <div key={message.id || index} className="space-y-6">
                                {getQuestion(message) && (
                                    <div className="flex justify-end">
                                        <div className="bg-primary text-primary-foreground rounded-lg rounded-tr-none px-4 py-2 max-w-xs lg:max-w-md shadow">
                                            <p className="text-sm">{getQuestion(message)}</p>
                                            {message.created_at && (
                                                <span className="text-xs opacity-70 block text-right mt-1">
                                                    {formatMessageTime(message.created_at)}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                )}
                                {getAnswer(message) && (
                                    <div className="flex justify-start">
                                        <div className="bg-background rounded-lg rounded-tl-none px-4 py-2 max-w-xs lg:max-w-md shadow">
                                            <ReactMarkdown
                                                components={{
                                                    p: ({ children }) => (
                                                        <p className="text-sm">{children}</p>
                                                    ),
                                                    ul: ({ children }) => (
                                                        <ul className="my-2 list-disc pl-5 text-sm">{children}</ul>
                                                    ),
                                                    ol: ({ children }) => (
                                                        <ol className="my-2 list-decimal pl-5 text-sm">{children}</ol>
                                                    ),
                                                    li: ({ children }) => (
                                                        <li className="my-0.5">{children}</li>
                                                    ),
                                                }}
                                            >
                                                {formatAnswerMarkdown(getAnswer(message))}
                                            </ReactMarkdown>
                                            {message.created_at && (
                                                <span className="text-xs text-muted-foreground block text-right mt-1">
                                                    {formatMessageTime(message.created_at)}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </ScrollArea>

                {/* Input Footer */}
                <div className="px-6 py-4 border-t border-border h-[70px] flex items-center justify-between">
                    <div className="flex items-center gap-4 w-full">
                        <div className="flex-1 flex items-center gap-2">
                            <Input
                                type="text"
                                placeholder="Type a message..."
                                className="flex-1 rounded-full h-10"
                            />
                            <Button variant="ghost" size="icon" className="flex-shrink-0 rounded-full [&_svg]:size-5">
                                <Send />
                            </Button>
                        </div>
                        <div className="flex items-center gap-1">
                            <Button variant="ghost" size="icon" className="rounded-full [&_svg]:size-5">
                                <Paperclip />
                            </Button>
                            <Button variant="ghost" size="icon" className="rounded-full [&_svg]:size-5">
                                <Mic />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Overlay */}
            {collapsed && (
                <div
                    className="absolute inset-0 bg-black/50 lg:hidden z-40"
                    onClick={() => setCollapsed(false)}
                />
            )}


            {loadingSessions && <GlobalLoader
                open={loadingSessions}
                message="Loading your website preview..."
            />}
        </div>
    );
}