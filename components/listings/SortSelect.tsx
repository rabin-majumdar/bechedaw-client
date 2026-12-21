"use client";

import { useRouter } from "next/navigation";
import { inputClass } from "@/lib/styles";

const options = [
    { value: "newest", label: "Newest first" },
    { value: "price_asc", label: "Price: Low to High" },
    { value: "price_desc", label: "Price: High to Low" },
    { value: "popular", label: "Most popular" },
];

export function SortSelect({ value, query }: { value: string; query: string }) {
    const router = useRouter();

    function onChange(e: React.ChangeEvent<HTMLSelectElement>) {
        const p = new URLSearchParams(query);
        p.delete("page");
        p.set("sort", e.target.value);
        router.push(`/listings?${p.toString()}`);
    }

    return (
        <label className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Sort by</span>
            <select value={value} onChange={onChange} className={`${inputClass} min-w-44`}>
                {options.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                ))}
            </select>
        </label>
    );
}