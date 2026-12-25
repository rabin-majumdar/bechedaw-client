"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { useApi } from "@/lib/use-api";
import { authFetch } from "@/lib/api-client";
import { formatDate, formatPrice } from "@/lib/format";
import { btnOutline, btnPrimary } from "@/lib/styles";
import type { OrderDetail } from "@/lib/dashboard-types";
import { ReasonDialog } from "../ReasonDialog";
import { StatusBadge } from "../StatusBadge";

const card = "rounded-xl border border-border bg-card p-5";

export function AdminOrderDetails({ id }: { id: string }) {
    const { data, loading, error, reload } = useApi<{ data: OrderDetail }>(`/orders/${id}`);
    const [dialog, setDialog] = useState<null | "refund" | "decline">(null);
    const [busy, setBusy] = useState(false);

    async function submit(reason: string) {
        setBusy(true);
        try {
            await authFetch(`/orders/${id}/${dialog === "refund" ? "refund" : "refund-reject"}`, {
                method: "POST",
                body: JSON.stringify({ reason }),
            });
            toast.success(dialog === "refund" ? "Order refunded" : "Refund request declined");
            setDialog(null);
            reload();
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Action failed");
        } finally {
            setBusy(false);
        }
    }

    const back = (
        <Link href="/dashboard/admin/orders" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
            <ArrowLeft className="size-4" /> Back to orders
        </Link>
    );

    if (loading) return <div className="h-96 animate-pulse rounded-xl bg-clay" />;
    if (error || !data) {
        return (
            <div>
                {back}
                <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
                    {error ?? "Order not found"}
                </p>
            </div>
        );
    }

    const o = data.data;
    const refundable = o.paymentStatus === "paid" && ["confirmed", "shipped", "delivered"].includes(o.status);
    const pendingRequest = o.refundRequest?.status === "requested";

    return (
        <div>
            {back}
            <div className="mb-6 flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-bold text-ink">Order #{o._id.slice(-8).toUpperCase()}</h1>
                <StatusBadge status={o.status} />
                <StatusBadge status={o.paymentStatus} />
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
                <div className="space-y-6">
                    <section className={card}>
                        <h2 className="mb-4 font-semibold text-ink">Item</h2>
                        <div className="flex items-center gap-4">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={o.listingSnapshot.image} alt="" className="size-20 rounded-xl border border-border object-cover" />
                            <div className="min-w-0">
                                <p className="font-semibold text-ink">{o.listingSnapshot.title}</p>
                                <p className="text-lg font-bold text-primary">{formatPrice(o.amount)}</p>
                                <p className="text-xs text-muted-foreground">Placed on {formatDate(o.createdAt)}</p>
                            </div>
                        </div>
                    </section>

                    {o.refundRequest && (
                        <section className={`${card} ${pendingRequest ? "border-primary/40 bg-primary/5" : ""}`}>
                            <div className="mb-2 flex items-center gap-2">
                                <h2 className="font-semibold text-ink">Refund request</h2>
                                <StatusBadge status={o.refundRequest.status} />
                            </div>
                            <p className="text-sm text-muted-foreground">
                                <span className="font-medium text-ink">Buyer&apos;s reason: </span>
                                {o.refundRequest.reason}
                            </p>
                            {o.refundRequest.adminNote && (
                                <p className="mt-1 text-sm text-muted-foreground">
                                    <span className="font-medium text-ink">Admin note: </span>
                                    {o.refundRequest.adminNote}
                                </p>
                            )}
                        </section>
                    )}

                    <section className={card}>
                        <h2 className="mb-4 font-semibold text-ink">Order timeline</h2>
                        <ol className="space-y-4">
                            {o.timeline.map((t, i) => (
                                <li key={i} className="flex gap-3">
                                    <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-primary" />
                                    <div>
                                        <p className="text-sm font-semibold capitalize text-ink">{t.status}</p>
                                        <p className="text-sm text-muted-foreground">{t.note}</p>
                                        <p className="text-xs text-muted-foreground">{formatDate(t.at)}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </section>
                </div>

                <aside className="space-y-6">
                    <section className={card}>
                        <h2 className="mb-3 font-semibold text-ink">Actions</h2>
                        {refundable ? (
                            <div className="space-y-2">
                                <button onClick={() => setDialog("refund")} className={`${btnPrimary} w-full`}>
                                    {pendingRequest ? "Approve and refund" : "Issue refund"}
                                </button>
                                {pendingRequest && (
                                    <button onClick={() => setDialog("decline")} className={`${btnOutline} w-full`}>Decline request</button>
                                )}
                                <p className="text-xs text-muted-foreground">
                                    A refund returns the full amount to the buyer through Stripe and reopens the listing if the item was not delivered.
                                </p>
                            </div>
                        ) : (
                            <p className="text-sm text-muted-foreground">No actions available for this order.</p>
                        )}
                    </section>

                    <section className={card}>
                        <h2 className="mb-3 font-semibold text-ink">Buyer</h2>
                        <p className="text-sm font-medium text-ink">{o.buyer?.name}</p>
                        <p className="text-sm text-muted-foreground">{o.buyer?.email}</p>
                    </section>

                    <section className={card}>
                        <h2 className="mb-3 font-semibold text-ink">Seller</h2>
                        <p className="text-sm font-medium text-ink">{o.seller?.businessName || o.seller?.name}</p>
                        <p className="text-sm text-muted-foreground">{o.seller?.email}</p>
                    </section>

                    <section className={card}>
                        <h2 className="mb-3 font-semibold text-ink">Shipping address</h2>
                        <p className="text-sm font-medium text-ink">{o.shippingAddress.fullName}</p>
                        <p className="text-sm text-muted-foreground">{o.shippingAddress.phone}</p>
                        <p className="text-sm text-muted-foreground">{o.shippingAddress.address}, {o.shippingAddress.city}</p>
                    </section>

                    <section className={card}>
                        <h2 className="mb-3 font-semibold text-ink">Payment</h2>
                        {o.payment ? (
                            <dl className="space-y-2 text-sm">
                                <div className="flex justify-between gap-3">
                                    <dt className="text-muted-foreground">Transaction</dt>
                                    <dd className="break-all text-right font-mono text-xs">{o.payment.transactionId}</dd>
                                </div>
                                <div className="flex justify-between gap-3">
                                    <dt className="text-muted-foreground">Method</dt>
                                    <dd className="capitalize">{o.payment.method}</dd>
                                </div>
                                <div className="flex justify-between gap-3">
                                    <dt className="text-muted-foreground">Status</dt>
                                    <dd><StatusBadge status={o.payment.status} /></dd>
                                </div>
                                <div className="flex justify-between gap-3">
                                    <dt className="text-muted-foreground">Amount</dt>
                                    <dd className="font-semibold">{formatPrice(o.payment.amount)}</dd>
                                </div>
                            </dl>
                        ) : (
                            <p className="text-sm text-muted-foreground">No payment recorded.</p>
                        )}
                    </section>
                </aside>
            </div>

            <ReasonDialog
                open={dialog === "refund"}
                title="Refund this order?"
                description="The full amount is returned to the buyer. Both buyer and seller will be notified."
                label="Reason for refund"
                confirmLabel="Refund"
                required
                destructive
                loading={busy}
                onCancel={() => setDialog(null)}
                onConfirm={submit}
            />
            <ReasonDialog
                open={dialog === "decline"}
                title="Decline this refund request?"
                description="The buyer will see your reason."
                label="Reason for declining"
                confirmLabel="Decline request"
                required
                loading={busy}
                onCancel={() => setDialog(null)}
                onConfirm={submit}
            />
        </div>
    );
}