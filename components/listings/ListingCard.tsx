import Link from "next/link";
import { MapPin } from "lucide-react";
import { btnOutline } from "@/lib/styles";
import { conditionMeta, formatPrice } from "@/lib/format";
import type { Listing } from "@/lib/types";
import { WishlistButton } from "./WishlistButton";

export function ListingCard({ listing }: { listing: Listing }) {
    const meta = conditionMeta[listing.condition];

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
            <div className="relative aspect-4/3 overflow-hidden bg-clay">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={listing.images[0]}
                    alt={listing.title}
                    loading="lazy"
                    className="size-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className={`absolute left-3 top-3 rounded-md px-2 py-1 text-xs font-semibold ${meta.className}`}>
                    {meta.label}
                </span>
                <WishlistButton listingId={listing._id} />
            </div>

            <div className="flex flex-1 flex-col gap-3 p-4">
                <div className="flex items-start justify-between gap-3">
                    <span className="truncate text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        {listing.category?.name ?? "Uncategorized"}
                    </span>
                    <span className="price-tag shrink-0 bg-primary py-1 pl-3 pr-5 text-sm font-bold text-primary-foreground">
                        {formatPrice(listing.price)}
                    </span>
                </div>


                <h3 className="line-clamp-1 text-base font-semibold text-ink">{listing.title}</h3>
                <p className="line-clamp-2 min-h-10 text-sm text-muted-foreground">{listing.description}</p>

                <div className="mt-auto space-y-3 pt-1">
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="size-4 shrink-0" />
                        <span className="truncate">{listing.location}</span>
                    </span>
                    <Link href={`/listings/${listing._id}`} className={`${btnOutline} w-full`}>
                        View Details
                    </Link>
                </div>
            </div>
        </article>
    );
}