import { Info, SearchX } from "lucide-react";
import { apiGet } from "@/lib/api";
import { buildQuery, pickParams, type SearchParams } from "@/lib/query";
import type { Category, ListingsResponse } from "@/lib/types";
import { ListingCard } from "@/components/listings/ListingCard";
import { FilterSidebar } from "@/components/listings/FilterSidebar";
import { SortSelect } from "@/components/listings/SortSelect";
import { Pagination } from "@/components/listings/Pagination";

export const metadata = { title: "Browse Listings | Bechedaw.com" };

function Message({ icon: Icon, title, text }: { icon: typeof Info; title: string; text: string }) {
    return (
        <div className="stitch flex flex-col items-center gap-2 rounded-xl bg-card px-6 py-16 text-center">
            <Icon className="size-10 text-muted-foreground" />
            <p className="font-semibold text-ink">{title}</p>
            <p className="max-w-sm text-sm text-muted-foreground">{text}</p>
        </div>
    );
}

export default async function ListingsPage({
    searchParams,
}: {
    searchParams: Promise<SearchParams>;
}) {
    const params = pickParams(await searchParams);

    const [listingsRes, categoriesRes] = await Promise.allSettled([
        apiGet<ListingsResponse>(`/listings?${buildQuery(params, { limit: "12" })}`, false),
        apiGet<{ data: Category[] }>("/categories"),
    ]);
    const result = listingsRes.status === "fulfilled" ? listingsRes.value : null;
    const categories = categoriesRes.status === "fulfilled" ? categoriesRes.value.data : [];

    const hasFilters = Object.keys(params).some((k) => k !== "sort" && k !== "page");

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-ink sm:text-4xl">Browse Listings</h1>
                <p className="mt-2 text-muted-foreground">
                    Find great pre-owned deals from verified sellers in your community.
                </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
                <FilterSidebar
                    key={buildQuery(params)}
                    categories={categories}
                    sort={params.sort}
                    initial={{
                        search: params.search ?? "",
                        category: params.category ?? "",
                        condition: params.condition ?? "",
                        minPrice: params.minPrice ?? "",
                        maxPrice: params.maxPrice ?? "",
                        location: params.location ?? "",
                    }}
                />

                <section>
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-sm text-muted-foreground">
                            {result ? `${result.pagination.total} listing${result.pagination.total === 1 ? "" : "s"} found` : ""}
                        </p>
                        <SortSelect value={params.sort ?? "newest"} query={buildQuery(params)} />
                    </div>

                    {!result ? (
                        <Message
                            icon={Info}
                            title="Could not load listings"
                            text="Something went wrong while contacting the server. Please try again shortly."
                        />
                    ) : result.data.length === 0 ? (
                        <Message
                            icon={SearchX}
                            title="No listings found"
                            text={hasFilters ? "Try changing or clearing your filters." : "No listings are available yet. Please check back soon."}
                        />
                    ) : (
                        <>
                            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                                {result.data.map((l) => (
                                    <ListingCard key={l._id} listing={l} />
                                ))}
                            </div>
                            <Pagination pagination={result.pagination} params={params} />
                        </>
                    )}
                </section>
            </div>
        </div>
    );
}