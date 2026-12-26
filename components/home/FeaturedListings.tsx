import { Suspense } from "react";
import { Info, PackageOpen } from "lucide-react";
import { apiGet } from "@/lib/api";
import type { ListingsResponse } from "@/lib/types";
import { ListingCard } from "@/components/listings/ListingCard";
import { ListingCardSkeleton } from "@/components/listings/ListingCardSkeleton";
import { SectionHeader } from "./SectionHeader";

const gridClass = "grid gap-6 sm:grid-cols-2 lg:grid-cols-4";

function Message({ icon: Icon, title, text }: { icon: typeof Info; title: string; text: string }) {
    return (
        <div className="stitch flex flex-col items-center gap-2 rounded-xl bg-card px-6 py-14 text-center">
            <Icon className="size-10 text-muted-foreground" />
            <p className="font-semibold text-ink">{title}</p>
            <p className="text-sm text-muted-foreground">{text}</p>
        </div>
    );
}

async function FeaturedGrid() {
    let listings: ListingsResponse["data"];
    try {
        const featured = await apiGet<ListingsResponse>("/listings?featured=true&limit=8");
        listings = featured.data;
        if (listings.length === 0) {
            listings = (await apiGet<ListingsResponse>("/listings?limit=8&sort=newest")).data;
        }
    } catch {
        return (
            <Message
                icon={Info}
                title="Could not load listings"
                text="Something went wrong while contacting the server. Please try again shortly."
            />
        );
    }

    if (listings.length === 0) {
        return (
            <Message
                icon={PackageOpen}
                title="No featured listings yet"
                text="Check back soon, or browse all listings to find something you like."
            />
        );
    }

    return (
        <div className={gridClass}>
            {listings.map((l) => (
                <ListingCard key={l._id} listing={l} />
            ))}
        </div>
    );
}

export function FeaturedListings() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <SectionHeader
                eyebrow="Hand-picked"
                title="Featured Listings"
                description="Fresh, approved listings from verified sellers in your community."
                href="/listings"
                hrefLabel="View all"
            />
            <Suspense
                fallback={
                    <div className={gridClass}>
                        {Array.from({ length: 4 }).map((_, i) => (
                            <ListingCardSkeleton key={i} />
                        ))}
                    </div>
                }
            >
                <FeaturedGrid />
            </Suspense>
        </section>
    );
}