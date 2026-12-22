"use client";

import { useState } from "react";
import Link from "next/link";
import { useApi } from "@/lib/use-api";
import { formatDate, formatPrice } from "@/lib/format";
import { btnOutline, inputClass } from "@/lib/styles";
import type { OrderListItem, Paged } from "@/lib/dashboard-types";
import { DataTable, PageControls, type Column } from "../DataTable";
import { StatusBadge } from "../StatusBadge";

const statuses = ["", "pending", "confirmed", "shipped", "delivered", "cancelled", "refunded"];

export function BuyerOrders({ basePath }: { basePath: string }) {
    const [page, setPage] = useState(1);
    const [status, setStatus] = useState("");
    const { data, loading, error } = useApi<Paged<OrderListItem>>(
        `/orders/mine?page=${page}&limit=8${status ? `&status=${status}` : ""}`
    );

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
                    <span className="line-clamp-1 max-w-48 font-medium text-ink">{o.listingSnapshot.title}</span>
                </div>
            ),
        },
        { key: "amount", header: "Amount", cell: (o) => <span className="font-semibold">{formatPrice(o.amount)}</span> },
        { key: "payment", header: "Payment", cell: (o) => <StatusBadge status={o.paymentStatus} /> },
        { key: "status", header: "Status", cell: (o) => <StatusBadge status={o.status} /> },
        { key: "date", header: "Date", cell: (o) => <span className="text-muted-foreground">{formatDate(o.createdAt)}</span> },
        {
            key: "action",
            header: "",
            cell: (o) => (
                <Link href={`${basePath}/${o._id}`} className={`${btnOutline} px-3 py-1.5`}>
                    View
                </Link>
            ),
        },
    ];

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
                <label className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground">Status</span>
                    <select
                        value={status}
                        onChange={(e) => {
                            setStatus(e.target.value);
                            setPage(1);
                        }}
                        className={`${inputClass} min-w-40 capitalize`}
                    >
                        {statuses.map((s) => (
                            <option key={s} value={s}>{s || "All statuses"}</option>
                        ))}
                    </select>
                </label>
            </div>

            {error ? (
                <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">{error}</p>
            ) : (
                <>
                    <DataTable
                        columns={columns}
                        rows={data?.data ?? []}
                        loading={loading}
                        emptyTitle="No orders found"
                        emptyText="Orders you place will appear here."
                    />
                    <PageControls page={page} totalPages={data?.pagination.totalPages ?? 1} onChange={setPage} />
                </>
            )}
        </div>
    );
}