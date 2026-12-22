"use client";

import { useState } from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { useApi } from "@/lib/use-api";
import { formatDate } from "@/lib/format";
import { btnOutline } from "@/lib/styles";
import type { Paged, ReviewItem } from "@/lib/dashboard-types";
import { PageControls } from "../DataTable";

export function MyReviews() {
    const [page, setPage] = useState(1);
    const { data, loading, error } = useApi<Paged<ReviewItem>>(`/reviews/mine?page=${page}&limit=6`);

    if (error) {
        return <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">{error}</p>;
    }
    if (loading) {
        return (
            <div className="grid gap-4 md:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-32 animate-pulse rounded-xl bg-clay" />)}
            </div>
        );
    }
    if (!data || data.data.length === 0) {
        return (
            <div className="stitch flex flex-col items-center gap-3 rounded-xl bg-card px-6 py-16 text-center">
                <p className="font-semibold text-ink">No reviews yet</p>
                <p className="max-w-sm text-sm text-muted-foreground">You can review an order once it has been delivered.</p>
                <Link href="/dashboard/user/orders" className={btnOutline}>Go to my orders</Link>
            </div>
        );
    }

    return (
        <div>
            <div className="grid gap-4 md:grid-cols-2">
                {data.data.map((r) => (
                    <article key={r._id} className="rounded-xl border border-border bg-card p-5">
                        <div className="mb-2 flex items-start justify-between gap-3">
                            <h2 className="line-clamp-1 font-semibold text-ink">{r.listingTitle}</h2>
                            <span className="text-xs text-muted-foreground">{formatDate(r.createdAt)}</span>
                        </div>
                        <div className="mb-2 flex gap-0.5" aria-label={`${r.rating} out of 5`}>
                            {[1, 2, 3, 4, 5].map((n) => (
                                <Star key={n} className={`size-4 ${n <= r.rating ? "fill-primary text-primary" : "text-border"}`} />
                            ))}
                        </div>
                        <p className="text-sm text-muted-foreground">{r.comment}</p>
                    </article>
                ))}
            </div>
            <PageControls page={page} totalPages={data.pagination.totalPages} onChange={setPage} />
        </div>
    );
}