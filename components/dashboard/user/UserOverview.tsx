"use client";

import Link from "next/link";
import { Heart, Receipt, Star, Wallet } from "lucide-react";
import { useApi } from "@/lib/use-api";
import { formatDate, formatPrice } from "@/lib/format";
import { btnOutline } from "@/lib/styles";
import type { OrderListItem, ReviewItem } from "@/lib/dashboard-types";
import { StatCard } from "../StatCard";
import { StatusBadge } from "../StatusBadge";
import { DonutChart, TrendChart } from "../Charts";

interface UserAnalytics {
    totalOrders: number;
    totalSpent: number;
    awaitingPayment: number;
    wishlistCount: number;
    reviewCount: number;
    monthly: { month: string; total: number; orders: number }[];
    byStatus: { status: string; count: number }[];
    recentOrders: OrderListItem[];
    recentReviews: ReviewItem[];
}

const panel = "rounded-xl border border-border bg-card p-5";

export function UserOverview() {
    const { data, loading, error } = useApi<{ data: UserAnalytics }>("/analytics/user");
    const d = data?.data;

    if (error) {
        return <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">{error}</p>;
    }

    return (
        <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard icon={Receipt} label="Total Orders" value={d?.totalOrders ?? 0} hint={d?.awaitingPayment ? `${d.awaitingPayment} awaiting payment` : undefined} loading={loading} />
                <StatCard icon={Wallet} label="Total Spent" value={formatPrice(d?.totalSpent ?? 0)} loading={loading} />
                <StatCard icon={Heart} label="Wishlist" value={d?.wishlistCount ?? 0} loading={loading} />
                <StatCard icon={Star} label="Reviews Given" value={d?.reviewCount ?? 0} loading={loading} />
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <section className={`${panel} lg:col-span-2`}>
                    <h2 className="mb-4 font-semibold text-ink">Spending, last 6 months</h2>
                    {loading ? <div className="h-72 animate-pulse rounded-xl bg-clay" /> : (
                        <TrendChart data={d!.monthly} series={[{ key: "total", label: "Spent" }]} type="area" format={formatPrice} />
                    )}
                </section>
                <section className={panel}>
                    <h2 className="mb-4 font-semibold text-ink">Orders by status</h2>
                    {loading ? <div className="h-72 animate-pulse rounded-xl bg-clay" /> : (
                        <DonutChart data={d!.byStatus.map((s) => ({ name: s.status, value: s.count }))} />
                    )}
                </section>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <section className={panel}>
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="font-semibold text-ink">Recent orders</h2>
                        <Link href="/dashboard/user/orders" className="text-sm font-medium text-primary hover:underline">View all</Link>
                    </div>
                    {!loading && d!.recentOrders.length === 0 ? (
                        <div className="py-8 text-center">
                            <p className="mb-3 text-sm text-muted-foreground">You have not placed any orders yet.</p>
                            <Link href="/listings" className={btnOutline}>Browse listings</Link>
                        </div>
                    ) : (
                        <ul className="divide-y divide-border">
                            {(d?.recentOrders ?? Array.from({ length: 3 }, () => null)).map((o, i) =>
                                o ? (
                                    <li key={o._id}>
                                        <Link href={`/dashboard/user/orders/${o._id}`} className="flex items-center gap-3 py-3 transition hover:bg-accent/50">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img src={o.listingSnapshot.image} alt="" className="size-10 rounded-lg border border-border object-cover" />
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-sm font-medium text-ink">{o.listingSnapshot.title}</p>
                                                <p className="text-xs text-muted-foreground">{formatDate(o.createdAt)} · {formatPrice(o.amount)}</p>
                                            </div>
                                            <StatusBadge status={o.status} />
                                        </Link>
                                    </li>
                                ) : (
                                    <li key={i} className="py-3"><div className="h-10 animate-pulse rounded bg-clay" /></li>
                                )
                            )}
                        </ul>
                    )}
                </section>

                <section className={panel}>
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="font-semibold text-ink">Recent reviews</h2>
                        <Link href="/dashboard/user/reviews" className="text-sm font-medium text-primary hover:underline">View all</Link>
                    </div>
                    {!loading && d!.recentReviews.length === 0 ? (
                        <p className="py-8 text-center text-sm text-muted-foreground">
                            Reviews you write for delivered orders will appear here.
                        </p>
                    ) : (
                        <ul className="space-y-4">
                            {(d?.recentReviews ?? []).map((r) => (
                                <li key={r._id}>
                                    <div className="flex items-center justify-between gap-2">
                                        <p className="truncate text-sm font-medium text-ink">{r.listingTitle}</p>
                                        <span className="flex shrink-0 items-center gap-1 text-sm font-semibold text-primary">
                                            <Star className="size-4 fill-primary" /> {r.rating}
                                        </span>
                                    </div>
                                    <p className="line-clamp-2 text-sm text-muted-foreground">{r.comment}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </div>
    );
}