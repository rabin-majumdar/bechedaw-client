"use client";

import { useEffect, useState } from "react";
import { btnDanger, btnOutline, btnPrimary, textareaClass } from "@/lib/styles";

interface Props {
    open: boolean;
    title: string;
    description: string;
    label?: string;
    confirmLabel?: string;
    required?: boolean;
    destructive?: boolean;
    loading?: boolean;
    onConfirm: (reason: string) => void;
    onCancel: () => void;
}

function Body({
    title, description, label = "Reason", confirmLabel = "Confirm",
    required, destructive, loading, onConfirm, onCancel,
}: Omit<Props, "open">) {
    const [reason, setReason] = useState("");
    const tooShort = !!required && reason.trim().length < 5;

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onCancel();
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [onCancel]);

    return (
        <div
            className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reason-title"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onCancel();
            }}
        >
            <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-xl">
                <h2 id="reason-title" className="text-lg font-semibold text-ink">{title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{description}</p>
                <label htmlFor="reason-input" className="mb-1.5 mt-4 block text-sm font-medium text-ink">
                    {label} {required ? "" : "(optional)"}
                </label>
                <textarea
                    id="reason-input"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    maxLength={300}
                    className={textareaClass}
                />
                {required && tooShort && reason.length > 0 && (
                    <p className="mt-1 text-xs text-destructive">Please write at least 5 characters.</p>
                )}
                <div className="mt-5 flex justify-end gap-2">
                    <button className={btnOutline} onClick={onCancel} disabled={loading}>Cancel</button>
                    <button
                        className={destructive ? btnDanger : btnPrimary}
                        onClick={() => onConfirm(reason.trim())}
                        disabled={loading || tooShort}
                    >
                        {loading ? "Please wait..." : confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}

export function ReasonDialog({ open, ...rest }: Props) {
    return open ? <Body {...rest} /> : null;
}