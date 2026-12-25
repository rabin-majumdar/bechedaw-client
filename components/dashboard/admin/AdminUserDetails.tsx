"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { useApi } from "@/lib/use-api";
import { authFetch } from "@/lib/api-client";
import { formatDate, formatPrice } from "@/lib/format";
import { btnOutline } from "@/lib/styles";
import type { AdminUserDetail, OrderListItem, Paged, SellerListing } from "@/lib/dashboard-types";
import { ConfirmDialog } from "../ConfirmDialog";
import { DataTable, type Column } from "../DataTable";
import { StatCard } from "../StatCard";
import { StatusBadge } from "../StatusBadge";
import { UserAvatar } from "../UserAvatar";
import { Banknote, Package } from "lucide-react";

const panel = "rounded-xl border border-border bg-card p-5";

const listingColumns: Column<SellerListing>[] = [
    {
        key: "title",
        header: "Listing",
        cell: (l) => (
            <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.images[0]} alt="" className="size-10 rounded-lg border border-border object-cover" />
                <span className="line-clamp-1 max-w-56 font-medium text-ink">{l.title}</span>
            </div>
        ),
    },
    { key: "price", header: "Price", cell: (l) => <span className="font-semibold">{formatPrice(l.price)}</span> },
    { key: "status", header: "Status", cell: (l) => <StatusBadge status={l.status} /> },
    { key: "views", header: "Views", cell: (l) => l.views },
    { key: "date", header: "Created", cell: (l) => <span className="text-muted-foreground">{formatDate(l.createdAt)}</span> },
];

const orderColumns: Column<OrderListItem>[] = [
    { key: "id", header: "Order", cell: (o) => <span className="font-mono text-xs">#{o._id.slice(-8).toUpperCase()}</span> },
    {
        key: "item",
        header: "Item",
        cell: (o) => <span className="line-clamp-1 max-w-56 font-medium text-ink">{o.listingSnapshot.title}</span>,
    },
    { key: "amount", header: "Amount", cell: (o) => <span className="font-semibold">{formatPrice(o.amount)}</span> },
    { key: "payment", header: "Payment", cell: (o) => <StatusBadge status={o.paymentStatus} /> },
    { key: "status", header: "Status", cell: (o) => <StatusBadge status={o.status} /> },
    { key: "date", header: "Date", cell: (o) => <span className="text-muted-foreground">{formatDate(o.createdAt)}</span> },
];

export function AdminUserDetails({ id }: { id: string }) {
    const detail = useApi<{ data: AdminUserDetail }>(`/admin/users/${id}`);
    const isSeller = detail.data?.data.user.role === "seller";
    const listings = useApi<Paged<SellerListing>>(isSeller ? `/listings/admin/all?seller=${id}&limit=10` : null);
    const [ban, setBan] = useState(false);
    const [busy, setBusy] = useState(false);

    const back = (
        <Link href="/dashboard/admin/users" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
            <ArrowLeft className="size-4" /> Back to users
        </Link>
    );

    if (detail.loading) return <div className="h-96 animate-pulse rounded-xl bg-clay" />;
    if (detail.error || !detail.data) {
        return (
            <div>
                {back}
                <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
                    {detail.error ?? "User not found"}
                </p>
            </div>
        );
    }

    const { user, orders, seller } = detail.data.data;

    async function toggleBan() {
        setBusy(true);
        try {
            await authFetch(`/admin/users/${id}/ban`, { method: "PATCH", body: JSON.stringify({ isBanned: !user.isBanned }) });
            toast.success(user.isBanned ? "User unbanned" : "User banned");
            setBan(false);
            detail.reload();
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Action failed");
        } finally {
            setBusy(false);
        }
    }

    const info = [
        ["Phone", user.phone],
        ["Address", user.address],
        ["Business name", user.businessName],
        ["Business description", user.businessDescription],
        ["Joined", formatDate(user.createdAt)],
    ].filter(([, v]) => v) as [string, string][];

    return (
        <div>
            {back}

            <div className="mb-6 flex flex-wrap items-center gap-4">
                <UserAvatar name={user.name} image={user.image} size="size-16" />
                <div className="min-w-0 flex-1">
                    <h1 className="truncate text-2xl font-bold text-ink">{user.name}</h1>
                    <p className="truncate text-sm text-muted-foreground">{user.email}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-clay px-2 py-1 text-xs font-semibold capitalize text-ink">{user.role}</span>
                        {user.role === "seller" && user.sellerStatus && <StatusBadge status={user.sellerStatus} />}
                        <StatusBadge status={user.isBanned ? "banned" : "active"} />
                    </div>
                </div>
                {user.role !== "admin" && (
                    <button onClick={() => setBan(true)} className={btnOutline}>
                        {user.isBanned ? "Unban user" : "Ban user"}
                    </button>
                )}
            </div>

            <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
                <section className={panel}>
                    <h2 className="mb-3 font-semibold text-ink">Details</h2>
                    {info.length === 0 ? (
                        <p className="text-sm text-muted-foreground">No additional details provided.</p>
                    ) : (
                        <dl className="space-y-3 text-sm">
                            {info.map(([k, v]) => (
                                <div key={k}>
                                    <dt className="text-xs uppercase tracking-wide text-muted-foreground">{k}</dt>
                                    <dd className="text-ink">{v}</dd>
                                </div>
                            ))}
                        </dl>
                    )}
                </section>

                <div className="space-y-6">
                    {seller && (
                        <div className="grid gap-4 sm:grid-cols-2">
                            <StatCard
                                icon={Package}
                                label="Listings"
                                value={Object.values(seller.listingsByStatus).reduce((s, n) => s + n, 0)}
                                hint={Object.entries(seller.listingsByStatus).map(([k, v]) => `${v} ${k}`).join(" · ") || undefined}
                            />
                            <StatCard
                                icon={Banknote}
                                label="Sales revenue"
                                value={formatPrice(seller.sales.revenue)}
                                hint={`${seller.sales.orders} paid order${seller.sales.orders === 1 ? "" : "s"}`}
                            />
                        </div>
                    )}

                    {isSeller && (
                        <section>
                            <h2 className="mb-3 font-semibold text-ink">Seller listings</h2>
                            <DataTable
                                columns={listingColumns}
                                rows={listings.data?.data ?? []}
                                loading={listings.loading}
                                emptyTitle="No listings yet"
                            />
                        </section>
                    )}

                    <section>
                        <h2 className="mb-3 font-semibold text-ink">Orders placed as a buyer</h2>
                        <DataTable columns={orderColumns} rows={orders} emptyTitle="No orders placed" />
                    </section>
                </div>
            </div>

            <ConfirmDialog
                open={ban}
                title={user.isBanned ? "Unban this user?" : "Ban this user?"}
                description={
                    user.isBanned
                        ? "They will be able to use their account again."
                        : "They will no longer be able to use their account. You can unban them at any time."
                }
                confirmLabel={user.isBanned ? "Unban user" : "Ban user"}
                destructive={!user.isBanned}
                loading={busy}
                onCancel={() => setBan(false)}
                onConfirm={toggleBan}
            />
        </div>
    );
}