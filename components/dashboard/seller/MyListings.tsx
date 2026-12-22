"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, Pencil, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useApi } from "@/lib/use-api";
import { authFetch } from "@/lib/api-client";
import { formatDate, formatPrice } from "@/lib/format";
import { btnOutline, inputClass } from "@/lib/styles";
import type { Paged, SellerListing } from "@/lib/dashboard-types";
import { ConfirmDialog } from "../ConfirmDialog";
import { DataTable, PageControls, type Column } from "../DataTable";
import { StatusBadge } from "../StatusBadge";

const statuses = ["", "pending", "approved", "rejected", "sold"];

export function MyListings() {
    const [page, setPage] = useState(1);
    const [status, setStatus] = useState("");
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");
    const [target, setTarget] = useState<SellerListing | null>(null);
    const [deleting, setDeleting] = useState(false);

    const { data, loading, error, reload } = useApi<Paged<SellerListing>>(
        `/listings/mine/all?page=${page}&limit=8${status ? `&status=${status}` : ""}${query ? `&search=${encodeURIComponent(query)}` : ""}`
    );

    async function confirmDelete() {
        if (!target) return;
        setDeleting(true);
        try {
            await authFetch(`/listings/${target._id}`, { method: "DELETE" });
            toast.success("Listing deleted");
            setTarget(null);
            reload();
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Could not delete listing");
        } finally {
            setDeleting(false);
        }
    }

    const iconBtn = `${btnOutline} size-9 !p-0`;

    const columns: Column<SellerListing>[] = [
        {
            key: "title",
            header: "Listing",
            cell: (l) => (
                <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={l.images[0]} alt="" className="size-12 rounded-lg border border-border object-cover" />
                    <div className="min-w-0">
                        <p className="line-clamp-1 max-w-56 font-medium text-ink">{l.title}</p>
                        {l.status === "rejected" && l.rejectionReason && (
                            <p className="line-clamp-1 max-w-56 text-xs text-destructive">Reason: {l.rejectionReason}</p>
                        )}
                    </div>
                </div>
            ),
        },
        { key: "price", header: "Price", cell: (l) => <span className="font-semibold">{formatPrice(l.price)}</span> },
        { key: "status", header: "Status", cell: (l) => <StatusBadge status={l.status} /> },
        { key: "views", header: "Views", cell: (l) => l.views },
        { key: "date", header: "Created", cell: (l) => <span className="text-muted-foreground">{formatDate(l.createdAt)}</span> },
        {
            key: "actions",
            header: "Actions",
            cell: (l) => (
                <div className="flex gap-2">
                    {l.status === "approved" && (
                        <Link href={`/listings/${l._id}`} className={iconBtn} aria-label={`View ${l.title}`}>
                            <Eye className="size-4" />
                        </Link>
                    )}
                    {l.status !== "sold" && (
                        <Link href={`/dashboard/seller/listings/${l._id}/edit`} className={iconBtn} aria-label={`Edit ${l.title}`}>
                            <Pencil className="size-4" />
                        </Link>
                    )}
                    <button onClick={() => setTarget(l)} className={`${iconBtn} text-destructive`} aria-label={`Delete ${l.title}`}>
                        <Trash2 className="size-4" />
                    </button>
                </div>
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
                        placeholder="Search my listings..."
                        aria-label="Search my listings"
                        className={`${inputClass} w-64 pl-9`}
                    />
                </form>
                <select
                    value={status}
                    onChange={(e) => {
                        setStatus(e.target.value);
                        setPage(1);
                    }}
                    aria-label="Filter by status"
                    className={`${inputClass} capitalize`}
                >
                    {statuses.map((s) => (
                        <option key={s} value={s}>{s || "All statuses"}</option>
                    ))}
                </select>
            </div>

            {error ? (
                <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">{error}</p>
            ) : (
                <>
                    <DataTable
                        columns={columns}
                        rows={data?.data ?? []}
                        loading={loading}
                        emptyTitle="No listings found"
                        emptyText="Create your first listing to start selling."
                    />
                    <PageControls page={page} totalPages={data?.pagination.totalPages ?? 1} onChange={setPage} />
                </>
            )}

            <ConfirmDialog
                open={!!target}
                title="Delete this listing?"
                description={`"${target?.title ?? ""}" will be removed from the marketplace. Listings with existing orders are archived so order history stays intact.`}
                confirmLabel="Delete listing"
                destructive
                loading={deleting}
                onCancel={() => setTarget(null)}
                onConfirm={confirmDelete}
            />
        </div>
    );
}