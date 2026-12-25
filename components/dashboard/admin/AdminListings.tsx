"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, Search, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useApi } from "@/lib/use-api";
import { authFetch } from "@/lib/api-client";
import { formatDate, formatPrice } from "@/lib/format";
import { btnOutline, inputClass } from "@/lib/styles";
import type { AdminCategory, AdminListing, Paged } from "@/lib/dashboard-types";
import { ConfirmDialog } from "../ConfirmDialog";
import { DataTable, PageControls, type Column } from "../DataTable";
import { ReasonDialog } from "../ReasonDialog";
import { StatusBadge } from "../StatusBadge";

type Action = { type: "approve" | "reject" | "delete"; listing: AdminListing };

const small = `${btnOutline} px-3 py-1.5`;
const iconBtn = `${btnOutline} size-9 !p-0`;

export function AdminListings({ initialStatus = "" }: { initialStatus?: string }) {
    const [page, setPage] = useState(1);
    const [status, setStatus] = useState(initialStatus);
    const [category, setCategory] = useState("");
    const [sort, setSort] = useState("newest");
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");
    const [action, setAction] = useState<Action | null>(null);
    const [busy, setBusy] = useState(false);

    const cats = useApi<{ data: AdminCategory[] }>("/categories/admin/all");
    const params = new URLSearchParams({ page: String(page), limit: "10", sort });
    if (status) params.set("status", status);
    if (category) params.set("category", category);
    if (query) params.set("search", query);
    const { data, loading, error, reload } = useApi<Paged<AdminListing>>(`/listings/admin/all?${params}`);

    const onFilter = (set: (v: string) => void) => (e: React.ChangeEvent<HTMLSelectElement>) => {
        set(e.target.value);
        setPage(1);
    };

    async function run(reason?: string) {
        if (!action) return;
        setBusy(true);
        try {
            const id = action.listing._id;
            if (action.type === "delete") {
                await authFetch(`/listings/${id}`, { method: "DELETE" });
            } else {
                await authFetch(`/listings/${id}/status`, {
                    method: "PATCH",
                    body: JSON.stringify({
                        status: action.type === "approve" ? "approved" : "rejected",
                        ...(reason ? { reason } : {}),
                    }),
                });
            }
            toast.success(
                action.type === "approve" ? "Listing approved" : action.type === "reject" ? "Listing rejected" : "Listing removed"
            );
            setAction(null);
            reload();
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Action failed");
        } finally {
            setBusy(false);
        }
    }

    async function toggleFeature(l: AdminListing) {
        try {
            await authFetch(`/listings/${l._id}/feature`, {
                method: "PATCH",
                body: JSON.stringify({ isFeatured: !l.isFeatured }),
            });
            toast.success(l.isFeatured ? "Listing unfeatured" : "Listing featured");
            reload();
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Action failed");
        }
    }

    const columns: Column<AdminListing>[] = [
        {
            key: "listing",
            header: "Listing",
            cell: (l) => (
                <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={l.images[0]} alt="" className="size-12 rounded-lg border border-border object-cover" />
                    <div className="min-w-0">
                        <p className="line-clamp-1 max-w-52 font-medium text-ink">{l.title}</p>
                        {l.seller && (
                            <Link href={`/dashboard/admin/users/${l.seller._id}`} className="text-xs text-primary hover:underline">
                                {l.seller.businessName || l.seller.name}
                            </Link>
                        )}
                    </div>
                </div>
            ),
        },
        { key: "category", header: "Category", cell: (l) => l.category?.name ?? "N/A" },
        { key: "price", header: "Price", cell: (l) => <span className="font-semibold">{formatPrice(l.price)}</span> },
        {
            key: "status",
            header: "Status",
            cell: (l) => (
                <div className="flex flex-wrap items-center gap-1.5">
                    <StatusBadge status={l.status} />
                    {l.isFeatured && <Star className="size-4 fill-primary text-primary" aria-label="Featured" />}
                </div>
            ),
        },
        { key: "views", header: "Views", cell: (l) => l.views },
        { key: "date", header: "Created", cell: (l) => <span className="text-muted-foreground">{formatDate(l.createdAt)}</span> },
        {
            key: "actions",
            header: "Actions",
            cell: (l) => (
                <div className="flex flex-wrap gap-2">
                    {(l.status === "pending" || l.status === "rejected") && (
                        <button onClick={() => setAction({ type: "approve", listing: l })} className={small}>Approve</button>
                    )}
                    {(l.status === "pending" || l.status === "approved") && (
                        <button onClick={() => setAction({ type: "reject", listing: l })} className={small}>Reject</button>
                    )}
                    {l.status === "approved" && (
                        <button onClick={() => toggleFeature(l)} className={small}>
                            {l.isFeatured ? "Unfeature" : "Feature"}
                        </button>
                    )}
                    {l.status === "approved" && (
                        <Link href={`/listings/${l._id}`} target="_blank" className={iconBtn} aria-label={`View ${l.title}`}>
                            <Eye className="size-4" />
                        </Link>
                    )}
                    <button onClick={() => setAction({ type: "delete", listing: l })} className={`${iconBtn} text-destructive`} aria-label={`Remove ${l.title}`}>
                        <Trash2 className="size-4" />
                    </button>
                </div>
            ),
        },
    ];

    const name = action?.listing.title ?? "";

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
                        placeholder="Search listings..."
                        aria-label="Search listings"
                        className={`${inputClass} w-64 pl-9`}
                    />
                </form>
                <select value={status} onChange={onFilter(setStatus)} aria-label="Filter by status" className={`${inputClass} capitalize`}>
                    <option value="">All statuses</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                    <option value="sold">Sold</option>
                </select>
                <select value={category} onChange={onFilter(setCategory)} aria-label="Filter by category" className={inputClass}>
                    <option value="">All categories</option>
                    {(cats.data?.data ?? []).map((c) => (
                        <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                </select>
                <select value={sort} onChange={onFilter(setSort)} aria-label="Sort listings" className={inputClass}>
                    <option value="newest">Newest first</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                    <option value="popular">Most viewed</option>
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
                        emptyText="Try changing your search or filters."
                    />
                    <PageControls page={page} totalPages={data?.pagination.totalPages ?? 1} onChange={setPage} />
                </>
            )}

            <ConfirmDialog
                open={action?.type === "approve"}
                title="Approve this listing?"
                description={`"${name}" will go live on the marketplace and the seller will be notified.`}
                confirmLabel="Approve"
                loading={busy}
                onCancel={() => setAction(null)}
                onConfirm={() => run()}
            />
            <ReasonDialog
                open={action?.type === "reject"}
                title="Reject this listing?"
                description={`"${name}" will be hidden from the marketplace. The seller will see your reason and can edit and resubmit.`}
                confirmLabel="Reject"
                required
                destructive
                loading={busy}
                onCancel={() => setAction(null)}
                onConfirm={(reason) => run(reason)}
            />
            <ConfirmDialog
                open={action?.type === "delete"}
                title="Remove this listing?"
                description={`"${name}" will be removed from the platform and the seller will be notified. Listings with orders are archived so order history stays intact.`}
                confirmLabel="Remove listing"
                destructive
                loading={busy}
                onCancel={() => setAction(null)}
                onConfirm={() => run()}
            />
        </div>
    );
}