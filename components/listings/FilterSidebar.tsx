"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { toast } from "sonner";
import { btnOutline, btnPrimary, inputClass } from "@/lib/styles";
import type { Category } from "@/lib/types";

export interface FilterValues {
    search: string;
    category: string;
    condition: string;
    minPrice: string;
    maxPrice: string;
    location: string;
}

const conditions = [
    { value: "new", label: "New" },
    { value: "like-new", label: "Like New" },
    { value: "used", label: "Used" },
    { value: "refurbished", label: "Refurbished" },
];

export function FilterSidebar({
    categories,
    initial,
    sort,
}: {
    categories: Category[];
    initial: FilterValues;
    sort?: string;
}) {
    const router = useRouter();
    const [values, setValues] = useState<FilterValues>(initial);
    const [open, setOpen] = useState(false);

    const change =
        (key: keyof FilterValues) =>
            (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
                setValues((v) => ({ ...v, [key]: e.target.value }));

    function apply(e: React.FormEvent) {
        e.preventDefault();
        const min = Number(values.minPrice);
        const max = Number(values.maxPrice);
        if (values.minPrice && values.maxPrice && min > max) {
            return toast.error("Minimum price cannot be greater than maximum price");
        }
        const p = new URLSearchParams();
        for (const [k, v] of Object.entries(values)) {
            if (v.trim()) p.set(k, v.trim());
        }
        if (sort) p.set("sort", sort);
        const qs = p.toString();
        router.push(qs ? `/listings?${qs}` : "/listings");
        setOpen(false);
    }

    const label = "mb-1.5 block text-sm font-medium text-ink";

    return (
        <aside className="lg:sticky lg:top-24 lg:self-start">
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                className={`${btnOutline} w-full lg:hidden`}
            >
                <SlidersHorizontal className="size-4" /> {open ? "Hide filters" : "Show filters"}
            </button>

            <form
                onSubmit={apply}
                className={`${open ? "block" : "hidden"} mt-3 space-y-4 rounded-xl border border-border bg-card p-5 lg:mt-0 lg:block`}
            >
                <h2 className="hidden text-lg font-semibold text-ink lg:block">Filters</h2>

                <div>
                    <label htmlFor="f-search" className={label}>Search</label>
                    <input id="f-search" value={values.search} onChange={change("search")}
                        placeholder="Title or description" className={`w-full ${inputClass}`} />
                </div>

                <div>
                    <label htmlFor="f-category" className={label}>Category</label>
                    <select id="f-category" value={values.category} onChange={change("category")}
                        className={`w-full ${inputClass}`}>
                        <option value="">All categories</option>
                        {categories.map((c) => (
                            <option key={c._id} value={c._id}>{c.name}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="f-condition" className={label}>Condition</label>
                    <select id="f-condition" value={values.condition} onChange={change("condition")}
                        className={`w-full ${inputClass}`}>
                        <option value="">Any condition</option>
                        {conditions.map((c) => (
                            <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <span className={label}>Price range (৳)</span>
                    <div className="grid grid-cols-2 gap-2">
                        <input type="number" min={0} value={values.minPrice} onChange={change("minPrice")}
                            placeholder="Min" aria-label="Minimum price" className={`w-full ${inputClass}`} />
                        <input type="number" min={0} value={values.maxPrice} onChange={change("maxPrice")}
                            placeholder="Max" aria-label="Maximum price" className={`w-full ${inputClass}`} />
                    </div>
                </div>

                <div>
                    <label htmlFor="f-location" className={label}>Location</label>
                    <input id="f-location" value={values.location} onChange={change("location")}
                        placeholder="e.g. Dhaka" className={`w-full ${inputClass}`} />
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                    <button type="submit" className={btnPrimary}>Apply</button>
                    <Link href="/listings" onClick={() => setOpen(false)} className={btnOutline}>Clear</Link>
                </div>
            </form>
        </aside>
    );
}