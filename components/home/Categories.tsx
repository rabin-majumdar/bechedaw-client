import Link from "next/link";
import { Armchair, BookOpen, Car, Shirt, Smartphone, Tag, Tv, type LucideIcon } from "lucide-react";
import { apiGet } from "@/lib/api";
import type { Category } from "@/lib/types";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

const icons: Record<string, LucideIcon> = {
    Electronics: Smartphone,
    Furniture: Armchair,
    Vehicles: Car,
    Books: BookOpen,
    Fashion: Shirt,
    "Home Appliances": Tv,
};

export async function Categories() {
    let categories: Category[] = [];
    try {
        categories = (await apiGet<{ data: Category[] }>("/categories")).data.slice(0, 6);
    } catch {
        return null;
    }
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
                    const Icon = icons[c.name] ?? Tag;
                    return (
                        <Reveal key={c._id} delay={i * 0.05} className="h-full">
                            <Link
                                href={`/listings?category=${c._id}`}
                                className="group flex h-40 flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card p-4 text-center transition duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-md"
                            >
                                <span className="flex size-14 items-center justify-center rounded-xl bg-clay text-ink transition group-hover:bg-primary group-hover:text-primary-foreground">
                                    <Icon className="size-7" />
                                </span>
                                <span className="text-sm font-semibold text-ink">{c.name}</span>
                            </Link>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}