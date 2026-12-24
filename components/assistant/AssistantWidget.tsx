"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, MapPin, RotateCcw, Send, X } from "lucide-react";
import { API_URL } from "@/lib/api";
import { conditionMeta, formatPrice } from "@/lib/format";
import type { Condition } from "@/lib/types";

interface AiListing {
    id: string;
    title: string;
    price: number;
    condition: Condition;
    location: string;
    category: string;
    image: string;
}

interface ChatMessage {
    id: string;
    role: "user" | "assistant";
    content: string;
    listings?: AiListing[];
    error?: boolean;
}

const suggestions = [
    "I need a used phone under ৳40,000 in Dhaka",
    "How do I sell something here?",
    "How do payments and refunds work?",
];

const HIDDEN_ON = ["/dashboard", "/login", "/register", "/checkout", "/payment"];
const uid = () => crypto.randomUUID();

export function AssistantWidget() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const endRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, [messages, loading, open]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, []);

    if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;

    async function ask(next: ChatMessage[]) {
        setMessages(next);
        setLoading(true);

        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 40000);
        try {
            const res = await fetch(`${API_URL}/api/ai/chat`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                signal: controller.signal,
                body: JSON.stringify({
                    messages: next
                        .filter((m) => !m.error)
                        .slice(-10)
                        .map((m) => ({ role: m.role, content: m.content })),
                }),
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(json.message || "Something went wrong");

            setMessages([
                ...next,
                { id: uid(), role: "assistant", content: json.data.reply, listings: json.data.listings },
            ]);
        } catch (err) {
            const message =
                err instanceof DOMException && err.name === "AbortError"
                    ? "The assistant took too long to respond."
                    : err instanceof Error && err.message !== "Failed to fetch"
                        ? err.message
                        : "Could not reach the assistant. Check your connection and try again.";
            setMessages([...next, { id: uid(), role: "assistant", content: message, error: true }]);
        } finally {
            clearTimeout(timer);
            setLoading(false);
            inputRef.current?.focus();
        }
    }

    function send(text: string) {
        const content = text.trim();
        if (!content || loading) return;
        setInput("");
        ask([...messages.filter((m) => !m.error), { id: uid(), role: "user", content }]);
    }

    const retry = () => ask(messages.filter((m) => !m.error));

    return (
        <>
            {!open && (
                <button
                    onClick={() => setOpen(true)}
                    aria-label="Open Bechedaw Assistant"
                    className="fixed bottom-4 right-4 z-50 flex h-14 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-lg transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                    <Bot className="size-5" />
                    <span className="hidden sm:inline">Ask Assistant</span>
                </button>
            )}

            <AnimatePresence>
                {open && (
                    <motion.section
                        role="dialog"
                        aria-label="Bechedaw Assistant"
                        initial={{ opacity: 0, y: 24, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 24, scale: 0.97 }}
                        transition={{ duration: 0.18 }}
                        className="fixed inset-x-3 bottom-3 z-50 flex h-[min(36rem,calc(100dvh-1.5rem))] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:inset-x-auto sm:right-4 sm:bottom-4 sm:w-[24rem]"
                    >
                        <header className="flex items-center gap-3 bg-ink px-4 py-3 text-white">
                            <span className="flex size-9 items-center justify-center rounded-xl bg-primary">
                                <Bot className="size-5" />
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold leading-tight">Bechedaw Assistant</p>
                                <p className="truncate text-xs text-white/70">Ask about listings, buying and selling</p>
                            </div>
                            {messages.length > 0 && (
                                <button
                                    onClick={() => setMessages([])}
                                    disabled={loading}
                                    aria-label="Start a new chat"
                                    className="flex size-8 items-center justify-center rounded-lg text-white/80 transition hover:bg-white/10 disabled:opacity-40"
                                >
                                    <RotateCcw className="size-4" />
                                </button>
                            )}
                            <button
                                onClick={() => setOpen(false)}
                                aria-label="Close assistant"
                                className="flex size-8 items-center justify-center rounded-lg text-white/80 transition hover:bg-white/10"
                            >
                                <X className="size-5" />
                            </button>
                        </header>

                        <div className="flex-1 space-y-3 overflow-y-auto bg-background p-4" aria-live="polite">
                            {messages.length === 0 && (
                                <div className="space-y-3">
                                    <div className="max-w-[92%] rounded-2xl rounded-bl-sm bg-clay px-3.5 py-2 text-sm text-ink">
                                        Hi! I can help you find pre-owned items, understand conditions and prices, or explain how buying and selling works here.
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {suggestions.map((s) => (
                                            <button
                                                key={s}
                                                onClick={() => send(s)}
                                                className="rounded-full border border-border bg-card px-3 py-1.5 text-left text-xs font-medium text-ink transition hover:border-primary hover:bg-accent"
                                            >
                                                {s}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {messages.map((m) =>
                                m.role === "user" ? (
                                    <div key={m.id} className="ml-auto max-w-[85%] whitespace-pre-line rounded-2xl rounded-br-sm bg-primary px-3.5 py-2 text-sm text-primary-foreground">
                                        {m.content}
                                    </div>
                                ) : (
                                    <div key={m.id} className="space-y-2">
                                        <div
                                            className={`max-w-[92%] whitespace-pre-line rounded-2xl rounded-bl-sm px-3.5 py-2 text-sm ${m.error ? "border border-destructive/30 bg-destructive/5 text-destructive" : "bg-clay text-ink"
                                                }`}
                                        >
                                            {m.content}
                                            {m.error && (
                                                <button onClick={retry} disabled={loading} className="mt-2 block text-xs font-semibold underline">
                                                    Try again
                                                </button>
                                            )}
                                        </div>
                                        {m.listings && m.listings.length > 0 && (
                                            <ul className="space-y-2">
                                                {m.listings.map((l) => (
                                                    <li key={l.id}>
                                                        <Link
                                                            href={`/listings/${l.id}`}
                                                            className="flex items-center gap-3 rounded-xl border border-border bg-card p-2 transition hover:border-primary hover:shadow-sm"
                                                        >
                                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                                            <img src={l.image} alt="" className="size-14 shrink-0 rounded-lg border border-border object-cover" />
                                                            <div className="min-w-0 flex-1">
                                                                <p className="line-clamp-1 text-sm font-semibold text-ink">{l.title}</p>
                                                                <p className="text-sm font-bold text-primary">{formatPrice(l.price)}</p>
                                                                <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                                                                    <span className="font-medium">{conditionMeta[l.condition]?.label ?? l.condition}</span>
                                                                    <span aria-hidden="true">·</span>
                                                                    <MapPin className="size-3 shrink-0" />
                                                                    <span className="truncate">{l.location}</span>
                                                                </p>
                                                            </div>
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                )
                            )}

                            {loading && (
                                <div role="status" aria-label="Assistant is typing" className="flex w-fit items-center gap-1 rounded-2xl rounded-bl-sm bg-clay px-4 py-3">
                                    {[0, 150, 300].map((d) => (
                                        <span
                                            key={d}
                                            className="size-2 animate-bounce rounded-full bg-ink/60"
                                            style={{ animationDelay: `${d}ms` }}
                                        />
                                    ))}
                                </div>
                            )}
                            <div ref={endRef} />
                        </div>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                send(input);
                            }}
                            className="border-t border-border bg-card p-3"
                        >
                            <div className="flex gap-2">
                                <input
                                    ref={inputRef}
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    maxLength={500}
                                    placeholder="Describe what you are looking for..."
                                    aria-label="Message"
                                    disabled={loading}
                                    className="h-10 min-w-0 flex-1 rounded-xl border border-border bg-background px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
                                />
                                <button
                                    type="submit"
                                    disabled={loading || !input.trim()}
                                    aria-label="Send message"
                                    className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
                                >
                                    <Send className="size-4" />
                                </button>
                            </div>
                            <p className="mt-2 text-center text-[11px] text-muted-foreground">
                                AI can make mistakes. Check listing details before you buy.
                            </p>
                        </form>
                    </motion.section>
                )}
            </AnimatePresence>
        </>
    );
}