import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, Eye, MapPin, CalendarDays, Tag } from "lucide-react";
import { ApiError, apiGet } from "@/lib/api";
import { conditionMeta, formatPrice } from "@/lib/format";
import type { Listing } from "@/lib/types";
import { ImageGallery } from "@/components/listings/ImageGallery";
import { BuyButton } from "@/components/listings/BuyButton";
import { WishlistButton } from "@/components/listings/WishlistButton";

export default async function ListingDetailsPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    let listing: Listing;
    try {
        listing = (await apiGet<{ data: Listing }>(`/listings/${id}`, false)).data;
    } catch (err) {
        if (err instanceof ApiError && (err.status === 404 || err.status === 400)) notFound();
        throw err;
    }

    const meta = conditionMeta[listing.condition];
    const posted = new Date(listing.createdAt).toLocaleDateString("en-GB", {
        day: "numeric", month: "short", year: "numeric",
    });

    const facts = [
        { icon: Tag, label: "Category", value: listing.category?.name ?? "Uncategorized" },
        { icon: MapPin, label: "Location", value: listing.location },
        { icon: CalendarDays, label: "Posted", value: posted },
        { icon: Eye, label: "Views", value: String(listing.views) },
    ];

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <Link href="/" className="hover:text-ink">Home</Link>/
                <Link href="/listings" className="hover:text-ink">Browse Listings</Link>/
                <span className="truncate text-ink">{listing.title}</span>
            </nav>

            <div className="grid gap-10 lg:grid-cols-2">
                <ImageGallery images={listing.images} title={listing.title} />

                <div className="space-y-6">
                    <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className={`rounded-md px-2 py-1 text-xs font-semibold ${meta.className}`}>{meta.label}</span>
                            {listing.status === "sold" && (
                                <span className="rounded-md bg-destructive px-2 py-1 text-xs font-semibold text-white">Sold</span>
                            )}
                        </div>
                        <h1 className="text-3xl font-bold text-ink sm:text-4xl">{listing.title}</h1>
                        <span className="price-tag inline-block bg-primary py-2 pl-4 pr-8 text-2xl font-extrabold text-primary-foreground">
                            {formatPrice(listing.price)}
                        </span>
                    </div>

                    <dl className="grid grid-cols-2 gap-3">
                        {facts.map(({ icon: Icon, label, value }) => (
                            <div key={label} className="flex items-center gap-3 rounded-xl border border-border bg-card p-3">
                                <Icon className="size-5 shrink-0 text-primary" />
                                <div className="min-w-0">
                                    <dt className="text-xs text-muted-foreground">{label}</dt>
                                    <dd className="truncate text-sm font-medium text-ink">{value}</dd>
                                </div>
                            </div>
                        ))}
                    </dl>

                    <div className="space-y-1.5">
                        <BuyButton listingId={listing._id} sellerId={listing.seller?._id} status={listing.status} />
                        <WishlistButton listingId={listing._id} variant="full" />
                        <p className="text-center text-xs text-muted-foreground">Secure online payment · Buyer protection through order tracking</p>
                    </div>

                    <div>
                        <h2 className="mb-2 text-lg font-semibold text-ink">Description</h2>
                        <p className="whitespace-pre-line text-muted-foreground">{listing.description}</p>
                    </div>

                    {listing.seller && (
                        <div className="stitch flex items-center gap-4 rounded-xl bg-card p-4">
                            {listing.seller.image ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={listing.seller.image} alt={listing.seller.name} className="size-14 rounded-full border border-border object-cover" />
                            ) : (
                                <span className="flex size-14 items-center justify-center rounded-full bg-ink text-lg font-semibold text-white">
                                    {listing.seller.name.charAt(0).toUpperCase()}
                                </span>
                            )}
                            <div className="min-w-0">
                                <p className="text-xs uppercase tracking-wide text-muted-foreground">Sold by</p>
                                <p className="truncate font-semibold text-ink">{listing.seller.businessName || listing.seller.name}</p>
                                <p className="flex items-center gap-1 text-xs font-medium text-success">
                                    <BadgeCheck className="size-4" /> Verified seller
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}