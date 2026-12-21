export function ListingCardSkeleton() {
    return (
        <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card" aria-hidden="true">
            <div className="aspect-4/3 animate-pulse bg-clay" />
            <div className="space-y-3 p-4">
                <div className="h-4 w-1/3 animate-pulse rounded bg-clay" />
                <div className="h-5 w-3/4 animate-pulse rounded bg-clay" />
                <div className="h-10 w-full animate-pulse rounded bg-clay" />
                <div className="h-10 w-full animate-pulse rounded-xl bg-clay" />
            </div>
        </div>
    );
}