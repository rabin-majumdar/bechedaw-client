"use client";

import Link from "next/link";
import { Banknote, Eye, Package, ShoppingBag, Star, Truck } from "lucide-react";
import { useApi } from "@/lib/use-api";
import { formatDate, formatPrice } from "@/lib/format";
import { btnOutline } from "@/lib/styles";
import { StatCard } from "../StatCard";
import { StatusBadge } from "../StatusBadge";
import { DonutChart, TrendChart } from "../Charts";

interface SellerAnalytics {
    listings: { total: number; active: number; pending: number; sold: number; rejected: number };
    totalViews: number;
    totalOrders: number;
    totalRevenue: number;
    pendingShipments: number;
    rating: { count: number; average: number };
    monthly: { month: string; revenue: number; orders: number }[];
    statusDistribution: { status: string; count: number }[];
    topCategories: { name: string; count: number }[];
    recentOrders: {
        _id: string;
        amount: number;
        status: string;
        createdAt: string;
        listingSnapshot: { title: string; image: string };
        buyer?: { name: string };
    }[];
}

const statusColors: Record<string, string> = {
    active: "#3F7D58",
    pending: "#A8743A",
    sold: "#1E1B4B",
    rejected: "#B42318",
};
const panel = "rounded-xl border border-border bg-card p-5";
const skeleton = <div className="h-72 animate-pulse rounded-xl bg-clay" />;

export function SellerOverview() {
    const { data, loading, error } = useApi<{ data: SellerAnalytics }>("/analytics/seller");
    const d = data?.data;

    if (error) {
        return <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">{error}</p>;
    }

    return (
        <div className="space-y-6">
            {d && d.pendingShipments > 0 && (
                <Link
                    href="/dashboard/seller/sales"
                    className="flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm font-medium text-ink transition hover:bg-primary/10"
                >
                    <Truck className="size-5 text-primary" />
                    You have {d.pendingShipments} paid order{d.pendingShipments === 1 ? "" : "s"} waiting to be shipped.
                </Link>
            )}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    icon={Package}
                    label="Total Listings"
                    value={d?.listings.total ?? 0}
                    hint={d ? `${d.listings.active} active · ${d.listings.pending} pending · ${d.listings.sold} sold` : undefined}
                    loading={loading}
                />
                <StatCard icon={ShoppingBag} label="Orders Received" value={d?.totalOrders ?? 0} loading={loading} />
                <StatCard icon={Banknote} label="Total Sales Revenue" value={formatPrice(d?.totalRevenue ?? 0)} loading={loading} />
                <StatCard icon={Truck} label="Pending Shipments" value={d?.pendingShipments ?? 0} loading={loading} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
                <StatCard icon={Eye} label="Total Listing Views" value={d?.totalViews ?? 0} loading={loading} />
                <StatCard
                    icon={Star}
                    label="Seller Rating"
                    value={d && d.rating.count > 0 ? `${d.rating.average} / 5` : "No reviews yet"}
                    hint={d && d.rating.count > 0 ? `${d.rating.count} review${d.rating.count === 1 ? "" : "s"}` : undefined}
                    loading={loading}
                />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <section className={panel}>
                    <h2 className="mb-4 font-semibold text-ink">Monthly revenue</h2>
                    {loading ? skeleton : (
                        <TrendChart data={d!.monthly} series={[{ key: "revenue", label: "Revenue" }]} type="area" format={formatPrice} />
                    )}
                </section>
                <section className={panel}>
                    <h2 className="mb-4 font-semibold text-ink">Monthly orders</h2>
                    {loading ? skeleton : (
                        <TrendChart data={d!.monthly} series={[{ key: "orders", label: "Orders", color: "#1E1B4B" }]} />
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
                    <h2 className="mb-4 font-semibold text-ink">Your top categories</h2>
                    {loading ? skeleton : <DonutChart data={d!.topCategories.map((c) => ({ name: c.name, value: c.count }))} />}
                </section>
            </div>

            <section className={panel}>
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-semibold text-ink">Recent orders</h2>
                    <Link href="/dashboard/seller/sales" className="text-sm font-medium text-primary hover:underline">View all</Link>
                </div>
                {!loading && d!.recentOrders.length === 0 ? (
                    <div className="py-8 text-center">
                        <p className="mb-3 text-sm text-muted-foreground">No orders yet. Keep your listings fresh to attract buyers.</p>
                        <Link href="/dashboard/seller/listings/create" className={btnOutline}>Create a listing</Link>
                    </div>
                ) : (
                    <ul className="divide-y divide-border">
                        {(d?.recentOrders ?? []).map((o) => (
                            <li key={o._id} className="flex items-center gap-3 py-3">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={o.listingSnapshot.image} alt="" className="size-10 rounded-lg border border-border object-cover" />
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-medium text-ink">{o.listingSnapshot.title}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {o.buyer?.name ?? "Buyer"} · {formatDate(o.createdAt)} · {formatPrice(o.amount)}
                                    </p>
                                </div>
                                <StatusBadge status={o.status} />
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
}