const styles: Record<string, string> = {
    pending: "bg-clay text-ink",
    unpaid: "bg-clay text-ink",
    confirmed: "bg-ink/10 text-ink",
    shipped: "bg-primary/10 text-primary",
    delivered: "bg-success/10 text-success",
    paid: "bg-success/10 text-success",
    approved: "bg-success/10 text-success",
    active: "bg-success/10 text-success",
    sold: "bg-ink/10 text-ink",
    cancelled: "bg-destructive/10 text-destructive",
    rejected: "bg-destructive/10 text-destructive",
    failed: "bg-destructive/10 text-destructive",
    refunded: "bg-[#7C4D8B]/10 text-[#7C4D8B]",
    banned: "bg-destructive/10 text-destructive",
    requested: "bg-clay text-ink",
};

export function StatusBadge({ status }: { status: string }) {
    return (
        <span
            className={`inline-block rounded-md px-2 py-1 text-xs font-semibold capitalize ${styles[status] ?? "bg-clay text-ink"}`}
        >
            {status}
        </span>
    );
}