"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useApi } from "@/lib/use-api";
import { useWishlist } from "@/lib/wishlist";
import { btnOutline } from "@/lib/styles";
import type { Listing, Pagination } from "@/lib/types";
import { ListingCard } from "@/components/listings/ListingCard";
import { ListingCardSkeleton } from "@/components/listings/ListingCardSkeleton";
import { PageControls } from "./DataTable";

export function WishlistGrid() {
    const [page, setPage] = useState(1);
    const { data, loading, error } = useApi<{ data: Listing[]; pagination: Pagination }>(
        `/wishlist?page=${page}&limit=12`
    );
    const { ids, loaded } = useWishlist();

    if (error) {
        return <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">{error}</p>;
    }
    if (loading) {
        return (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 3 }).map((_, i) => <ListingCardSkeleton key={i} />)}
            </div>
        );
    }

    const items = (data?.data ?? []).filter((l) => !loaded || ids.has(l._id));

    if (items.length === 0) {
        return (
            <div className="stitch flex flex-col items-center gap-3 rounded-xl bg-card px-6 py-16 text-center">
                <Heart className="size-10 text-muted-foreground" />
                <p className="font-semibold text-ink">Your wishlist is empty</p>
                <p className="max-w-sm text-sm text-muted-foreground">
                    Tap the heart on any listing to save it here for later.
                </p>
                <Link href="/listings" className={btnOutline}>Browse listings</Link>
            </div>
        );
    }

    return (
        <div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((l) => <ListingCard key={l._id} listing={l} />)}
            </div>
            <PageControls page={page} totalPages={data?.pagination.totalPages ?? 1} onChange={setPage} />
        </div>
    );
}