"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { useApi } from "@/lib/use-api";
import { formatDate, formatPrice } from "@/lib/format";
import { btnOutline, inputClass } from "@/lib/styles";
import type { OrderListItem, Paged } from "@/lib/dashboard-types";
import { DataTable, PageControls, type Column } from "../DataTable";
import { StatusBadge } from "../StatusBadge";

const orderStatuses = ["", "pending", "confirmed", "shipped", "delivered", "cancelled", "refunded"];
const paymentStatuses = ["", "unpaid", "paid", "failed", "refunded"];

export function AdminOrders({ initialRefund = false }: { initialRefund?: boolean }) {
    const [page, setPage] = useState(1);
    const [status, setStatus] = useState("");
    const [payment, setPayment] = useState("");
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [refundOnly, setRefundOnly] = useState(initialRefund);
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");

    const params = new URLSearchParams({ page: String(page), limit: "10" });
    if (status) params.set("status", status);
    if (payment) params.set("paymentStatus", payment);
    if (from) params.set("from", from);
    if (to) params.set("to", to);
    if (refundOnly) params.set("refundRequested", "true");
    if (query) params.set("search", query);
    const { data, loading, error } = useApi<Paged<OrderListItem>>(`/orders/admin/all?${params}`);

    const reset = <T,>(set: (v: T) => void) => (v: T) => {
        set(v);
        setPage(1);
    };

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
            key: "parties",
            header: "Buyer / Seller",
            cell: (o) => (
                <div className="max-w-44 text-xs">
                    <p className="truncate text-sm font-medium text-ink">{o.buyer?.name ?? "N/A"}</p>
                    <p className="truncate text-muted-foreground">to {o.seller?.businessName || o.seller?.name || "N/A"}</p>
                </div>
            ),
        },
        { key: "amount", header: "Amount", cell: (o) => <span className="font-semibold">{formatPrice(o.amount)}</span> },
        { key: "payment", header: "Payment", cell: (o) => <StatusBadge status={o.paymentStatus} /> },
        {
            key: "status",
            header: "Status",
            cell: (o) => (
                <div className="flex flex-wrap gap-1.5">
                    <StatusBadge status={o.status} />
                    {o.refundRequest?.status === "requested" && (
                        <span className="rounded-md bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">Refund requested</span>
                    )}
                </div>
            ),
        },
        { key: "date", header: "Date", cell: (o) => <span className="text-muted-foreground">{formatDate(o.createdAt)}</span> },
        {
            key: "action",
            header: "",
            cell: (o) => (
                <Link href={`/dashboard/admin/orders/${o._id}`} className={`${btnOutline} px-3 py-1.5`}>View</Link>
            ),
        },
    ];

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-end gap-3">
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
                        placeholder="Order ID, buyer or seller..."
                        aria-label="Search orders"
                        className={`${inputClass} w-64 pl-9`}
                    />
                </form>
                <select value={status} onChange={(e) => reset(setStatus)(e.target.value)} aria-label="Filter by order status" className={`${inputClass} capitalize`}>
                    {orderStatuses.map((s) => <option key={s} value={s}>{s || "All order statuses"}</option>)}
                </select>
                <select value={payment} onChange={(e) => reset(setPayment)(e.target.value)} aria-label="Filter by payment status" className={`${inputClass} capitalize`}>
                    {paymentStatuses.map((s) => <option key={s} value={s}>{s || "All payment statuses"}</option>)}
                </select>
                <label className="text-xs text-muted-foreground">
                    From
                    <input type="date" value={from} onChange={(e) => reset(setFrom)(e.target.value)} className={`${inputClass} mt-1 block`} />
                </label>
                <label className="text-xs text-muted-foreground">
                    To
                    <input type="date" value={to} onChange={(e) => reset(setTo)(e.target.value)} className={`${inputClass} mt-1 block`} />
                </label>
                <label className="flex h-10 items-center gap-2 text-sm font-medium text-ink">
                    <input
                        type="checkbox"
                        checked={refundOnly}
                        onChange={(e) => reset(setRefundOnly)(e.target.checked)}
                        className="size-4 accent-[#C2410C]"
                    />
                    Refund requests only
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
                        emptyText="Try changing your search or filters."
                    />
                    <PageControls page={page} totalPages={data?.pagination.totalPages ?? 1} onChange={setPage} />
                </>
            )}
        </div>
    );
}