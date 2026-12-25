"use client";

import { useState } from "react";
import Link from "next/link";
import { Banknote, CheckCircle2, RotateCcw, Search, Undo2 } from "lucide-react";
import { useApi } from "@/lib/use-api";
import { formatDate, formatPrice } from "@/lib/format";
import { inputClass } from "@/lib/styles";
import type { Paged, PaymentItem } from "@/lib/dashboard-types";
import { DataTable, PageControls, type Column } from "../DataTable";
import { StatCard } from "../StatCard";
import { StatusBadge } from "../StatusBadge";

interface Summary {
    paid: { count: number; total: number };
    refunded: { count: number; total: number };
}

export function AdminTransactions() {
    const [page, setPage] = useState(1);
    const [status, setStatus] = useState("");
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");

    const summary = useApi<{ data: Summary }>("/payments/summary");
    const params = new URLSearchParams({ page: String(page), limit: "10" });
    if (status) params.set("status", status);
    if (query) params.set("search", query);
    const { data, loading, error } = useApi<Paged<PaymentItem>>(`/payments?${params}`);
    const s = summary.data?.data;

    const columns: Column<PaymentItem>[] = [
        {
            key: "txn",
            header: "Transaction ID",
            cell: (p) => <span className="font-mono text-xs">{p.transactionId}</span>,
        },
        {
            key: "order",
            header: "Order",
            cell: (p) => (
                <Link href={`/dashboard/admin/orders/${p.orderId}`} className="font-mono text-xs text-primary hover:underline">
                    #{p.orderId.slice(-8).toUpperCase()}
                </Link>
            ),
        },
        {
            key: "buyer",
            header: "Buyer",
            cell: (p) => (
                <div className="max-w-40 text-xs">
                    <p className="truncate text-sm font-medium text-ink">{p.buyer?.name ?? "N/A"}</p>
                    <p className="truncate text-muted-foreground">{p.buyer?.email}</p>
                </div>
            ),
        },
        {
            key: "seller",
            header: "Seller",
            cell: (p) => <span className="line-clamp-1 max-w-36">{p.seller?.name ?? "N/A"}</span>,
        },
        { key: "amount", header: "Amount", cell: (p) => <span className="font-semibold">{formatPrice(p.amount)}</span> },
        { key: "method", header: "Method", cell: (p) => <span className="capitalize">{p.method}</span> },
        { key: "status", header: "Status", cell: (p) => <StatusBadge status={p.status} /> },
        { key: "date", header: "Date", cell: (p) => <span className="text-muted-foreground">{formatDate(p.createdAt)}</span> },
    ];

    return (
        <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard icon={Banknote} label="Total revenue" value={formatPrice(s?.paid.total ?? 0)} hint="From paid transactions" loading={summary.loading} />
                <StatCard icon={CheckCircle2} label="Successful payments" value={s?.paid.count ?? 0} loading={summary.loading} />
                <StatCard icon={Undo2} label="Refunded amount" value={formatPrice(s?.refunded.total ?? 0)} loading={summary.loading} />
                <StatCard icon={RotateCcw} label="Refunded payments" value={s?.refunded.count ?? 0} loading={summary.loading} />
            </div>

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
                            placeholder="Transaction or order ID..."
                            aria-label="Search transactions"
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
                        <option value="">All statuses</option>
                        <option value="paid">Paid</option>
                        <option value="refunded">Refunded</option>
                        <option value="failed">Failed</option>
                        <option value="pending">Pending</option>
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
                            emptyTitle="No transactions found"
                            emptyText="Payments will appear here once buyers start paying."
                        />
                        <PageControls page={page} totalPages={data?.pagination.totalPages ?? 1} onChange={setPage} />
                    </>
                )}
            </div>
        </div>
    );
}