import type { Condition } from "./types";

export const formatPrice = (n: number) => `৳${new Intl.NumberFormat("en-IN").format(n)}`;

export const conditionMeta: Record<Condition, { label: string; className: string }> = {
    new: { label: "New", className: "bg-success text-white" },
    "like-new": { label: "Like New", className: "bg-ink text-white" },
    used: { label: "Used", className: "bg-clay text-ink" },
    refurbished: { label: "Refurbished", className: "bg-primary/10 text-primary" },
};