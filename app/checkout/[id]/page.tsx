import { notFound } from "next/navigation";
import { ApiError, apiGet } from "@/lib/api";
import { conditionMeta, formatPrice } from "@/lib/format";
import type { Listing } from "@/lib/types";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata = { title: "Checkout | Bechedaw.com" };

export default async function CheckoutPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    let listing: Listing;
    try {
        listing = (await apiGet<{ data: Listing }>(`/listings/${id}`, false)).data;
    } catch (err) {
        if (err instanceof ApiError && (err.status === 404 || err.status === 400)) notFound();
        throw err;
    }
    if (listing.status !== "approved") notFound();

    const meta = conditionMeta[listing.condition];

    return (
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
            <h1 className="mb-8 text-3xl font-bold text-ink">Checkout</h1>
            <div className="grid gap-8 md:grid-cols-[1fr_22rem]">
                <CheckoutForm listingId={listing._id} sellerId={listing.seller?._id} />

                <aside className="h-fit space-y-4 rounded-xl border border-border bg-card p-5 md:sticky md:top-24">
                    <h2 className="text-lg font-semibold text-ink">Order summary</h2>
                    <div className="aspect-4/3 overflow-hidden rounded-xl bg-clay">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={listing.images[0]} alt={listing.title} className="size-full object-cover" />
                    </div>
                    <div>
                        <p className="font-semibold text-ink">{listing.title}</p>
                        <p className="text-sm text-muted-foreground">
                            {meta.label} · {listing.location}
                        </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-border pt-4">
                        <span className="text-sm text-muted-foreground">Total</span>
                        <span className="text-xl font-extrabold text-primary">{formatPrice(listing.price)}</span>
                    </div>
                </aside>
            </div>
        </div>
    );
}