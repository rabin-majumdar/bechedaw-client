import Link from "next/link";
import { Info, Tag } from "lucide-react";
import { apiGet } from "@/lib/api";
import { categoryIcons } from "@/lib/category-icons";
import type { Category } from "@/lib/types";

export const metadata = { title: "Categories | Bechedaw.com" };

export default async function CategoriesPage() {
    const categories = await apiGet<{ data: Category[] }>("/categories", 60)
        .then((r) => r.data)
        .catch(() => null);

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-ink sm:text-4xl">Categories</h1>
                <p className="mt-2 text-muted-foreground">
                    Pick a category to explore pre-owned items from verified sellers.
                </p>
            </div>

            {!categories ? (
                <div className="stitch flex flex-col items-center gap-2 rounded-xl bg-card px-6 py-16 text-center">
                    <Info className="size-10 text-muted-foreground" />
                    <p className="font-semibold text-ink">Could not load categories</p>
                    <p className="text-sm text-muted-foreground">Please try again shortly.</p>
                </div>
            ) : categories.length === 0 ? (
                <div className="stitch rounded-xl bg-card px-6 py-16 text-center text-muted-foreground">
                    No categories available yet.
                </div>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {categories.map((c) => {
                        const Icon = categoryIcons[c.name] ?? Tag;
                        const n = c.listingCount ?? 0;
                        return (
                            <Link
                                key={c._id}
                                href={`/listings?category=${c._id}`}
                                className="group flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-6 transition duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-md"
                            >
                                <span className="flex size-14 items-center justify-center rounded-xl bg-clay text-ink transition group-hover:bg-primary group-hover:text-primary-foreground">
                                    <Icon className="size-7" />
                                </span>
                                <div className="flex-1 space-y-1">
                                    <h2 className="text-lg font-semibold text-ink">{c.name}</h2>
                                    <p className="line-clamp-2 min-h-10 text-sm text-muted-foreground">
                                        {c.description || "Browse listings in this category."}
                                    </p>
                                </div>
                                <span className="text-sm font-medium text-primary">
                                    {n} listing{n === 1 ? "" : "s"} →
                                </span>
                            </Link>
                        );
                    })}
                </div>
            )}
        </div>
    );
}