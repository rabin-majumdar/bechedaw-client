import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { buildQuery } from "@/lib/query";
import type { Pagination as PaginationData } from "@/lib/types";

function pageList(current: number, total: number) {
    const pages = [...new Set([1, total, current - 1, current, current + 1])]
        .filter((n) => n >= 1 && n <= total)
        .sort((a, b) => a - b);
    const out: (number | "gap")[] = [];
    pages.forEach((n, i) => {
        if (i > 0 && n - pages[i - 1] > 1) out.push("gap");
        out.push(n);
    });
    return out;
}

export function Pagination({
    pagination,
    params,
}: {
    pagination: PaginationData;
    params: Record<string, string>;
}) {
    const { page, totalPages } = pagination;
    if (totalPages <= 1) return null;

    const href = (n: number) => {
        const qs = buildQuery(params, { page: n > 1 ? String(n) : undefined });
        return qs ? `/listings?${qs}` : "/listings";
    };

    const base =
        "flex h-10 min-w-10 items-center justify-center rounded-xl border px-3 text-sm font-medium transition";

    return (
        <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {page > 1 ? (
                <Link href={href(page - 1)} className={`${base} border-border bg-card hover:bg-accent`} aria-label="Previous page">
                    <ChevronLeft className="size-4" />
                </Link>
            ) : (
                <span className={`${base} border-border bg-card opacity-40`}><ChevronLeft className="size-4" /></span>
            )}

            {pageList(page, totalPages).map((n, i) =>
                n === "gap" ? (
                    <span key={`gap-${i}`} className="px-1 text-muted-foreground">…</span>
                ) : (
                    <Link
                        key={n}
                        href={href(n)}
                        aria-current={n === page ? "page" : undefined}
                        className={`${base} ${n === page ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-accent"}`}
                    >
                        {n}
                    </Link>
                )
            )}

            {page < totalPages ? (
                <Link href={href(page + 1)} className={`${base} border-border bg-card hover:bg-accent`} aria-label="Next page">
                    <ChevronRight className="size-4" />
                </Link>
            ) : (
                <span className={`${base} border-border bg-card opacity-40`}><ChevronRight className="size-4" /></span>
            )}
        </nav>
    );
}