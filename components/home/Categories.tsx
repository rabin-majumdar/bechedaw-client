import Link from "next/link";
import { Tag } from "lucide-react";
import { apiGet } from "@/lib/api";
import { categoryIcons } from "@/lib/category-icons";
import type { Category } from "@/lib/types";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

export async function Categories() {
    const categories = await apiGet<{ data: Category[] }>("/categories")
        .then((r) => r.data.slice(0, 6))
        .catch(() => []);
    if (categories.length === 0) return null;

    return (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <SectionHeader
                eyebrow="Browse by type"
                title="Popular Categories"
                href="/categories"
                hrefLabel="All categories"
            />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
                {categories.map((c, i) => {
                    const Icon = categoryIcons[c.name] ?? Tag;
                    return (
                        <Reveal key={c._id} delay={i * 0.05} className="h-full">
                            <Link
                                href={`/listings?category=${c._id}`}
                                className="group flex h-44 flex-col items-center justify-center gap-2 rounded-xl border border-border bg-card p-4 text-center transition duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-md"
                            >
                                <span className="flex size-14 items-center justify-center rounded-xl bg-clay text-ink transition group-hover:bg-primary group-hover:text-primary-foreground">
                                    <Icon className="size-7" />
                                </span>
                                <span className="text-sm font-semibold text-ink">{c.name}</span>
                                <span className="text-xs text-muted-foreground">
                                    {c.listingCount ?? 0} listing{c.listingCount === 1 ? "" : "s"}
                                </span>
                            </Link>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}