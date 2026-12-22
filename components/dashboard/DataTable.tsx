"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export interface Column<T> {
    key: string;
    header: string;
    cell: (row: T) => React.ReactNode;
    className?: string;
}

export function DataTable<T extends { _id: string }>({
    columns,
    rows,
    loading,
    emptyTitle = "Nothing here yet",
    emptyText,
}: {
    columns: Column<T>[];
    rows: T[];
    loading?: boolean;
    emptyTitle?: string;
    emptyText?: string;
}) {
    return (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full min-w-170 text-left text-sm">
                <thead className="border-b border-border bg-clay/50 text-xs uppercase tracking-wide text-muted-foreground">
                    <tr>
                        {columns.map((c) => (
                            <th key={c.key} scope="col" className={`px-4 py-3 font-semibold ${c.className ?? ""}`}>
                                {c.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">
                    {loading ? (
                        Array.from({ length: 5 }).map((_, i) => (
                            <tr key={i}>
                                {columns.map((c) => (
                                    <td key={c.key} className="px-4 py-4">
                                        <div className="h-4 animate-pulse rounded bg-clay" />
                                    </td>
                                ))}
                            </tr>
                        ))
                    ) : rows.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="px-4 py-14 text-center">
                                <p className="font-semibold text-ink">{emptyTitle}</p>
                                {emptyText && <p className="mt-1 text-sm text-muted-foreground">{emptyText}</p>}
                            </td>
                        </tr>
                    ) : (
                        rows.map((row) => (
                            <tr key={row._id} className="transition hover:bg-accent/50">
                                {columns.map((c) => (
                                    <td key={c.key} className={`px-4 py-3 align-middle ${c.className ?? ""}`}>
                                        {c.cell(row)}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}

export function PageControls({
    page,
    totalPages,
    onChange,
}: {
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
}) {
    if (totalPages <= 1) return null;
    const btn =
        "flex size-9 items-center justify-center rounded-xl border border-border bg-card transition hover:bg-accent disabled:opacity-40 disabled:hover:bg-card";
    return (
        <div className="mt-4 flex items-center justify-end gap-3 text-sm">
            <span className="text-muted-foreground">
                Page {page} of {totalPages}
            </span>
            <button className={btn} disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Previous page">
                <ChevronLeft className="size-4" />
            </button>
            <button className={btn} disabled={page >= totalPages} onClick={() => onChange(page + 1)} aria-label="Next page">
                <ChevronRight className="size-4" />
            </button>
        </div>
    );
}