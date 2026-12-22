"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell } from "lucide-react";
import { toast } from "sonner";
import { useApi } from "@/lib/use-api";
import { authFetch } from "@/lib/api-client";
import { timeAgo } from "@/lib/format";
import type { NotificationItem } from "@/lib/dashboard-types";

export function NotificationBell() {
    const router = useRouter();
    const { data, reload } = useApi<{ data: NotificationItem[]; unreadCount: number }>("/notifications?limit=8");
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onDown = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        document.addEventListener("mousedown", onDown);
        document.addEventListener("keydown", onKey);
        const timer = setInterval(reload, 60000);
        return () => {
            document.removeEventListener("mousedown", onDown);
            document.removeEventListener("keydown", onKey);
            clearInterval(timer);
        };
    }, [reload]);

    const unread = data?.unreadCount ?? 0;

    async function openItem(n: NotificationItem) {
        setOpen(false);
        if (!n.isRead) {
            await authFetch(`/notifications/${n._id}/read`, { method: "PATCH" }).catch(() => { });
            reload();
        }
        if (n.link) router.push(n.link);
    }

    async function readAll() {
        try {
            await authFetch("/notifications/read-all", { method: "PATCH" });
            reload();
        } catch {
            toast.error("Could not update notifications");
        }
    }

    return (
        <div ref={ref} className="relative">
            <button
                onClick={() => setOpen((v) => !v)}
                aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
                aria-expanded={open}
                className="relative flex size-10 items-center justify-center rounded-xl border border-border bg-card transition hover:bg-accent"
            >
                <Bell className="size-5" />
                {unread > 0 && (
                    <span className="absolute -right-1 -top-1 flex min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold text-white">
                        {unread > 9 ? "9+" : unread}
                    </span>
                )}
            </button>

            {open && (
                <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-border bg-popover shadow-lg">
                    <div className="flex items-center justify-between border-b border-border px-4 py-3">
                        <p className="text-sm font-semibold text-ink">Notifications</p>
                        {unread > 0 && (
                            <button onClick={readAll} className="text-xs font-medium text-primary hover:underline">
                                Mark all read
                            </button>
                        )}
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                        {!data || data.data.length === 0 ? (
                            <p className="px-4 py-10 text-center text-sm text-muted-foreground">No notifications yet</p>
                        ) : (
                            data.data.map((n) => (
                                <button
                                    key={n._id}
                                    onClick={() => openItem(n)}
                                    className={`block w-full border-b border-border px-4 py-3 text-left transition last:border-0 hover:bg-accent ${n.isRead ? "" : "bg-clay/40"
                                        }`}
                                >
                                    <p className="text-sm font-semibold text-ink">{n.title}</p>
                                    <p className="line-clamp-2 text-xs text-muted-foreground">{n.message}</p>
                                    <p className="mt-1 text-[11px] text-muted-foreground">{timeAgo(n.createdAt)}</p>
                                </button>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}