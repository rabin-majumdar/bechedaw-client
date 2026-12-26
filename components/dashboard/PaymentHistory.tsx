"use client";

import { useState } from "react";
import Link from "next/link";
import { useApi } from "@/lib/use-api";
import { formatDate, formatPrice } from "@/lib/format";
import { inputClass } from "@/lib/styles";
import type { Paged, PaymentItem } from "@/lib/dashboard-types";
import { DataTable, PageControls, type Column } from "./DataTable";
import { StatusBadge } from "./StatusBadge";

export function PaymentHistory({ as, orderBase }: { as?: "seller"; orderBase?: string }) {
    const [page, setPage] = useState(1);
    const [status, setStatus] = useState("");

    const params = new URLSearchParams({ page: String(page), limit: "10" });
    if (as) params.set("as", as);
    if (status) params.set("status", status);
    const { data, loading, error } = useApi<Paged<PaymentItem>>(`/payments?${params}`);

    const columns: Column<PaymentItem>[] = [
        { key: "txn", header: "Transaction ID", cell: (p) => <span className="font-mono text-xs">{p.transactionId}</span> },
        {
            key: "order",
            header: "Order",
            cell: (p) =>
                orderBase ? (
                    <Link href={`${orderBase}/${p.orderId}`} className="font-mono text-xs text-primary hover:underline">
                        #{p.orderId.slice(-8).toUpperCase()}
                    </Link>
                ) : (
                    <span className="font-mono text-xs">#{p.orderId.slice(-8).toUpperCase()}</span>
                ),
        },
        { key: "item", header: "Item", cell: (p) => <span className="line-clamp-1 max-w-48 font-medium text-ink">{p.listingTitle}</span> },
        {
            key: "party",
            header: as === "seller" ? "Buyer" : "Seller",
            cell: (p) => <span className="line-clamp-1 max-w-36">{(as === "seller" ? p.buyer?.name : p.seller?.name) ?? "N/A"}</span>,
        },
        { key: "amount", header: "Amount", cell: (p) => <span className="font-semibold">{formatPrice(p.amount)}</span> },
        { key: "method", header: "Method", cell: (p) => <span className="capitalize">{p.method}</span> },
        { key: "status", header: "Status", cell: (p) => <StatusBadge status={p.status} /> },
        { key: "date", header: "Date", cell: (p) => <span className="text-muted-foreground">{formatDate(p.createdAt)}</span> },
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
                <option value="">All statuses</option>
                <option value="paid">Paid</option>
                <option value="refunded">Refunded</option>
            </select>

            {error ? (
                <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">{error}</p>
            ) : (
                <>
                    <DataTable
                        columns={columns}
                        rows={data?.data ?? []}
                        loading={loading}
                        emptyTitle="No payments yet"
                        emptyText={as === "seller" ? "Payments for your sold items will appear here." : "Payments you make will appear here."}
                    />
                    <PageControls page={page} totalPages={data?.pagination.totalPages ?? 1} onChange={setPage} />
                </>
            )}
        </div>
    );
}