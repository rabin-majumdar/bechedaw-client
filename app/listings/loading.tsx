import { ListingCardSkeleton } from "@/components/listings/ListingCardSkeleton";

export default function Loading() {
    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
            <div className="mb-8 space-y-3">
                <div className="h-10 w-64 animate-pulse rounded bg-clay" />
                <div className="h-4 w-80 max-w-full animate-pulse rounded bg-clay" />
            </div>
            <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
                <div className="hidden h-96 animate-pulse rounded-xl bg-clay lg:block" />
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <ListingCardSkeleton key={i} />
                    ))}
                </div>
            </div>
        </div>
    );
}