"use client";

import Link from "next/link";
import { AlertCircle, Banknote, ClipboardList, Package, ShoppingBag, Store, Users } from "lucide-react";
import { useApi } from "@/lib/use-api";
import { formatPrice } from "@/lib/format";
import { StatCard } from "../StatCard";
import { DonutChart, TrendChart } from "../Charts";

interface AdminAnalytics {
    users: { total: number; buyers: number; banned: number };
    sellers: { total: number; pending: number; approved: number; rejected: number };
    listings: { total: number; active: number; pending: number; sold: number; rejected: number };
    orders: { total: number; refunded: number; refundRequests: number };
    revenue: number;
    pendingApplications: number;
    trends: Record<string, string | number>[];
    statusDistribution: { status: string; count: number }[];
    topCategories: { name: string; count: number }[];
    topSellers: { _id: string; name: string; revenue: number; orders: number }[];
}

const statusColors: Record<string, string> = {
    active: "#3F7D58",
    pending: "#A8743A",
    sold: "#1E1B4B",
    rejected: "#B42318",
};
const panel = "rounded-xl border border-border bg-card p-5";
const skeleton = <div className="h-72 animate-pulse rounded-xl bg-clay" />;

export function AdminOverview() {
    const { data, loading, error } = useApi<{ data: AdminAnalytics }>("/analytics/admin");
    const d = data?.data;

    if (error) {
        return <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">{error}</p>;
    }

    const alerts = d
        ? [
            { n: d.pendingApplications, text: "seller application(s) waiting for review", href: "/dashboard/admin/sellers" },
            { n: d.sellers.pending, text: "seller account(s) awaiting approval", href: "/dashboard/admin/sellers" },
            { n: d.listings.pending, text: "listing(s) waiting for approval", href: "/dashboard/admin/listings?status=pending" },
            { n: d.orders.refundRequests, text: "refund request(s) to handle", href: "/dashboard/admin/orders?refundRequested=true" },
        ].filter((a) => a.n > 0)
        : [];

    return (
        <div className="space-y-6">
            {alerts.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-2">
                    {alerts.map((a) => (
                        <Link
                            key={a.text}
                            href={a.href}
                            className="flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm font-medium text-ink transition hover:bg-primary/10"
                        >
                            <AlertCircle className="size-5 shrink-0 text-primary" />
                            <span>
                                <strong>{a.n}</strong> {a.text}
                            </span>
                        </Link>
                    ))}
                </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <StatCard
                    icon={Users}
                    label="Total Users"
                    value={d?.users.total ?? 0}
                    hint={d ? `${d.users.buyers} buyers${d.users.banned ? ` · ${d.users.banned} banned` : ""}` : undefined}
                    loading={loading}
                />
                <StatCard
                    icon={Store}
                    label="Total Sellers"
                    value={d?.sellers.total ?? 0}
                    hint={d ? `${d.sellers.approved} approved · ${d.sellers.pending} pending` : undefined}
                    loading={loading}
                />
                <StatCard
                    icon={Package}
                    label="Total Listings"
                    value={d?.listings.total ?? 0}
                    hint={d ? `${d.listings.active} active · ${d.listings.pending} pending · ${d.listings.sold} sold` : undefined}
                    loading={loading}
                />
                <StatCard
                    icon={ShoppingBag}
                    label="Total Orders"
                    value={d?.orders.total ?? 0}
                    hint={d && d.orders.refunded ? `${d.orders.refunded} refunded` : undefined}
                    loading={loading}
                />
                <StatCard icon={Banknote} label="Total Revenue" value={formatPrice(d?.revenue ?? 0)} loading={loading} />
                <StatCard icon={ClipboardList} label="Pending Applications" value={d?.pendingApplications ?? 0} loading={loading} />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <section className={panel}>
                    <h2 className="mb-4 font-semibold text-ink">Monthly listings and orders</h2>
                    {loading ? skeleton : (
                        <TrendChart
                            data={d!.trends}
                            series={[
                                { key: "listings", label: "New listings" },
                                { key: "orders", label: "Orders", color: "#1E1B4B" },
                            ]}
                        />
                    )}
                </section>
                <section className={panel}>
                    <h2 className="mb-4 font-semibold text-ink">Monthly revenue</h2>
                    {loading ? skeleton : (
                        <TrendChart data={d!.trends} series={[{ key: "revenue", label: "Revenue" }]} type="area" format={formatPrice} />
                    )}
                </section>
                <section className={panel}>
                    <h2 className="mb-4 font-semibold text-ink">Listing status</h2>
                    {loading ? skeleton : (
                        <DonutChart
                            data={d!.statusDistribution.map((s) => ({ name: s.status, value: s.count, color: statusColors[s.status] }))}
                        />
                    )}
                </section>
                <section className={panel}>
                    <h2 className="mb-4 font-semibold text-ink">Most popular categories</h2>
                    {loading ? skeleton : <DonutChart data={d!.topCategories.map((c) => ({ name: c.name, value: c.count }))} />}
                </section>
                <section className={panel}>
                    <h2 className="mb-4 font-semibold text-ink">Seller applications and approvals</h2>
                    {loading ? skeleton : (
                        <TrendChart
                            data={d!.trends}
                            series={[
                                { key: "applications", label: "Applications" },
                                { key: "approved", label: "Approved", color: "#3F7D58" },
                                { key: "rejected", label: "Rejected", color: "#B42318" },
                            ]}
                        />
                    )}
                </section>
                <section className={panel}>
                    <h2 className="mb-4 font-semibold text-ink">Top sellers by revenue</h2>
                    {!loading && d!.topSellers.length === 0 ? (
                        <p className="py-24 text-center text-sm text-muted-foreground">No sales yet</p>
                    ) : (
                        <ol className="space-y-3">
                            {(d?.topSellers ?? []).map((s, i) => (
                                <li key={s._id}>
                                    <Link
                                        href={`/dashboard/admin/users/${s._id}`}
                                        className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-accent/60"
                                    >
                                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-clay text-sm font-bold text-ink">
                                            {i + 1}
                                        </span>
                                        <span className="min-w-0 flex-1 truncate font-medium text-ink">{s.name}</span>
                                        <span className="text-right text-sm">
                                            <span className="block font-semibold text-primary">{formatPrice(s.revenue)}</span>
                                            <span className="text-xs text-muted-foreground">{s.orders} order{s.orders === 1 ? "" : "s"}</span>
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ol>
                    )}
                </section>
            </div>
        </div>
    );
}