"use client";

import { useState } from "react";
import { Search, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useApi } from "@/lib/use-api";
import { authFetch } from "@/lib/api-client";
import { formatDate } from "@/lib/format";
import { btnOutline, inputClass } from "@/lib/styles";
import type { AdminReview, Paged } from "@/lib/dashboard-types";
import { ConfirmDialog } from "../ConfirmDialog";
import { DataTable, PageControls, type Column } from "../DataTable";
import { UserAvatar } from "../UserAvatar";

export function AdminReviews() {
    const [page, setPage] = useState(1);
    const [rating, setRating] = useState("");
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");
    const [target, setTarget] = useState<AdminReview | null>(null);
    const [busy, setBusy] = useState(false);

    const params = new URLSearchParams({ page: String(page), limit: "10" });
    if (rating) params.set("rating", rating);
    if (query) params.set("search", query);
    const { data, loading, error, reload } = useApi<Paged<AdminReview>>(`/reviews/admin/all?${params}`);

    async function remove() {
        if (!target) return;
        setBusy(true);
        try {
            await authFetch(`/reviews/${target._id}`, { method: "DELETE" });
            toast.success("Review removed");
            setTarget(null);
            reload();
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Could not remove review");
        } finally {
            setBusy(false);
        }
    }

    const columns: Column<AdminReview>[] = [
        {
            key: "reviewer",
            header: "Reviewer",
            cell: (r) => (
                <div className="flex items-center gap-3">
                    <UserAvatar name={r.reviewer?.name ?? "?"} image={r.reviewer?.image} />
                    <span className="max-w-32 truncate font-medium text-ink">{r.reviewer?.name ?? "Deleted user"}</span>
                </div>
            ),
        },
        {
            key: "for",
            header: "For",
            cell: (r) => (
                <div className="max-w-44 text-xs">
                    <p className="truncate text-sm font-medium text-ink">{r.listingTitle}</p>
                    <p className="truncate text-muted-foreground">Seller: {r.seller?.name ?? "N/A"}</p>
                </div>
            ),
        },
        {
            key: "rating",
            header: "Rating",
            cell: (r) => (
                <div className="flex gap-0.5" aria-label={`${r.rating} out of 5`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} className={`size-4 ${n <= r.rating ? "fill-primary text-primary" : "text-border"}`} />
                    ))}
                </div>
            ),
        },
        {
            key: "comment",
            header: "Comment",
            cell: (r) => <span className="line-clamp-2 max-w-72 text-muted-foreground" title={r.comment}>{r.comment}</span>,
        },
        { key: "date", header: "Date", cell: (r) => <span className="text-muted-foreground">{formatDate(r.createdAt)}</span> },
        {
            key: "action",
            header: "",
            cell: (r) => (
                <button
                    onClick={() => setTarget(r)}
                    className={`${btnOutline} size-9 p-0! text-destructive`}
                    aria-label={`Remove review by ${r.reviewer?.name ?? "user"}`}
                >
                    <Trash2 className="size-4" />
                </button>
            ),
        },
    ];

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        setQuery(search.trim());
                        setPage(1);
                    }}
                    className="relative"
                    role="search"
                >
                    <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search comments or listings..."
                        aria-label="Search reviews"
                        className={`${inputClass} w-64 pl-9`}
                    />
                </form>
                <select
                    value={rating}
                    onChange={(e) => {
                        setRating(e.target.value);
                        setPage(1);
                    }}
                    aria-label="Filter by rating"
                    className={inputClass}
                >
                    <option value="">All ratings</option>
                    {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>{n} star{n > 1 ? "s" : ""}</option>
                    ))}
                </select>
            </div>

            {error ? (
                <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">{error}</p>
            ) : (
                <>
                    <DataTable columns={columns} rows={data?.data ?? []} loading={loading} emptyTitle="No reviews found" />
                    <PageControls page={page} totalPages={data?.pagination.totalPages ?? 1} onChange={setPage} />
                </>
            )}

            <ConfirmDialog
                open={!!target}
                title="Remove this review?"
                description="Use this for abusive, fake or fraudulent reviews. The reviewer will be notified and the seller's rating is recalculated."
                confirmLabel="Remove review"
                destructive
                loading={busy}
                onCancel={() => setTarget(null)}
                onConfirm={remove}
            />
        </div>
    );
}