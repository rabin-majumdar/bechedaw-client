import type { LucideIcon } from "lucide-react";

export function StatCard({
    icon: Icon,
    label,
    value,
    hint,
    loading,
}: {
    icon: LucideIcon;
    label: string;
    value: string | number;
    hint?: string;
    loading?: boolean;
}) {
    return (
        <div className="flex h-full items-center gap-4 rounded-xl border border-border bg-card p-5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-clay text-ink">
                <Icon className="size-6" />
            </span>
            <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{label}</p>
                {loading ? (
                    <div className="mt-1 h-7 w-20 animate-pulse rounded bg-clay" />
                ) : (
                    <p className="truncate text-2xl font-bold text-ink">{value}</p>
                )}
                {hint && !loading && <p className="truncate text-xs text-muted-foreground">{hint}</p>}
            </div>
        </div>
    );
}