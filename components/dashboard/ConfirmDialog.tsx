"use client";

import { useEffect } from "react";
import { btnDanger, btnOutline, btnPrimary } from "@/lib/styles";

export function ConfirmDialog({
    open,
    title,
    description,
    confirmLabel = "Confirm",
    destructive = false,
    loading = false,
    onConfirm,
    onCancel,
}: {
    open: boolean;
    title: string;
    description: string;
    confirmLabel?: string;
    destructive?: boolean;
    loading?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}) {
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onCancel();
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open, onCancel]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onCancel();
            }}
        >
            <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-xl">
                <h2 id="confirm-title" className="text-lg font-semibold text-ink">{title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{description}</p>
                <div className="mt-6 flex justify-end gap-2">
                    <button className={btnOutline} onClick={onCancel} disabled={loading}>Cancel</button>
                    <button
                        className={destructive ? btnDanger : btnPrimary}
                        onClick={onConfirm}
                        disabled={loading}
                        autoFocus
                    >
                        {loading ? "Please wait..." : confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}