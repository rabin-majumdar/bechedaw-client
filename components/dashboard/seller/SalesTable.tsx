"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useApi } from "@/lib/use-api";
import { authFetch } from "@/lib/api-client";
import { formatDate, formatPrice } from "@/lib/format";
import { btnOutline, btnPrimary, inputClass } from "@/lib/styles";
import type { OrderListItem, Paged } from "@/lib/dashboard-types";
import { ConfirmDialog } from "../ConfirmDialog";
import { DataTable, PageControls, type Column } from "../DataTable";
import { StatusBadge } from "../StatusBadge";

const statuses = ["", "confirmed", "shipped", "delivered", "refunded"];

export function SalesTable() {
    const [page, setPage] = useState(1);
    const [status, setStatus] = useState("");
    const [action, setAction] = useState<{ order: OrderListItem; type: "ship" | "deliver" } | null>(null);
    const [busy, setBusy] = useState(false);

    const { data, loading, error, reload } = useApi<Paged<OrderListItem>>(
        `/orders/sales?page=${page}&limit=8${status ? `&status=${status}` : ""}`
    );

    async function confirmAction() {
        if (!action) return;
        setBusy(true);
        try {
            await authFetch(`/orders/${action.order._id}/${action.type}`, { method: "PATCH" });
            toast.success(action.type === "ship" ? "Order marked as shipped" : "Order marked as delivered");
            setAction(null);
            reload();
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Could not update order");
        } finally {
            setBusy(false);
        }
    }

    const columns: Column<OrderListItem>[] = [
        {
            key: "id",
            header: "Order",
            cell: (o) => <span className="font-mono text-xs">#{o._id.slice(-8).toUpperCase()}</span>,
        },
        {
            key: "item",
            header: "Item",
            cell: (o) => (
                <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={o.listingSnapshot.image} alt="" className="size-10 rounded-lg border border-border object-cover" />
                    <span className="line-clamp-1 max-w-40 font-medium text-ink">{o.listingSnapshot.title}</span>
                </div>
            ),
        },
        {
            key: "buyer",
            header: "Buyer & ship to",
            cell: (o) => (
                <div className="max-w-56 text-xs">
                    <p className="text-sm font-medium text-ink">{o.shippingAddress?.fullName ?? o.buyer?.name}</p>
                    <p className="text-muted-foreground">{o.shippingAddress?.phone}</p>
                    <p className="line-clamp-2 text-muted-foreground" title={`${o.shippingAddress?.address}, ${o.shippingAddress?.city}`}>
                        {o.shippingAddress?.address}, {o.shippingAddress?.city}
                    </p>
                </div>
            ),
        },
        { key: "amount", header: "Amount", cell: (o) => <span className="font-semibold">{formatPrice(o.amount)}</span> },
        { key: "payment", header: "Payment", cell: (o) => <StatusBadge status={o.paymentStatus} /> },
        { key: "status", header: "Status", cell: (o) => <StatusBadge status={o.status} /> },
        { key: "date", header: "Date", cell: (o) => <span className="text-muted-foreground">{formatDate(o.createdAt)}</span> },
        {
            key: "action",
            header: "Action",
            cell: (o) =>
                o.status === "confirmed" ? (
                    <button onClick={() => setAction({ order: o, type: "ship" })} className={`${btnPrimary} px-3 py-1.5`}>
                        Mark shipped
                    </button>
                ) : o.status === "shipped" ? (
                    <button onClick={() => setAction({ order: o, type: "deliver" })} className={`${btnOutline} px-3 py-1.5`}>
                        Mark delivered
                    </button>
                ) : (
                    <span className="text-xs text-muted-foreground">No action</span>
                ),
        },
    ];

    return (
        <div className="space-y-4">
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

            {error ? (
                <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">{error}</p>
            ) : (
                <>
                    <DataTable
                        columns={columns}
                        rows={data?.data ?? []}
                        loading={loading}
                        emptyTitle="No sales yet"
                        emptyText="Paid orders for your listings will appear here."
                    />
                    <PageControls page={page} totalPages={data?.pagination.totalPages ?? 1} onChange={setPage} />
                </>
            )}

            <ConfirmDialog
                open={!!action}
                title={action?.type === "ship" ? "Mark this order as shipped?" : "Mark this order as delivered?"}
                description={
                    action?.type === "ship"
                        ? "The buyer will be notified that the item is on its way."
                        : "Only confirm once the item has reached the buyer. The buyer will then be able to review you."
                }
                confirmLabel={action?.type === "ship" ? "Mark shipped" : "Mark delivered"}
                loading={busy}
                onCancel={() => setAction(null)}
                onConfirm={confirmAction}
            />
        </div>
    );
}