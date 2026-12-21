export default function Loading() {
    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
            <div className="mb-6 h-4 w-64 animate-pulse rounded bg-clay" />
            <div className="grid gap-10 lg:grid-cols-2">
                <div className="aspect-4/3 animate-pulse rounded-xl bg-clay" />
                <div className="space-y-5">
                    <div className="h-6 w-24 animate-pulse rounded bg-clay" />
                    <div className="h-10 w-3/4 animate-pulse rounded bg-clay" />
                    <div className="h-12 w-40 animate-pulse rounded bg-clay" />
                    <div className="h-24 animate-pulse rounded-xl bg-clay" />
                    <div className="h-12 animate-pulse rounded-xl bg-clay" />
                </div>
            </div>
        </div>
    );
}