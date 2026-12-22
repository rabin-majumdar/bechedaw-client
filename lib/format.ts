import type { Condition } from "./types";

export const formatPrice = (n: number) => `৳${new Intl.NumberFormat("en-IN").format(n)}`;

export const conditionMeta: Record<Condition, { label: string; className: string }> = {
    new: { label: "New", className: "bg-success text-white" },
    "like-new": { label: "Like New", className: "bg-ink text-white" },
    used: { label: "Used", className: "bg-clay text-ink" },
    refurbished: { label: "Refurbished", className: "bg-primary/10 text-primary" },
};

export const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export function timeAgo(iso: string) {
    const s = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
    const units: [number, string][] = [[86400, "d"], [3600, "h"], [60, "m"]];
    for (const [n, u] of units) if (s >= n) return `${Math.floor(s / n)}${u} ago`;
    return "just now";
}