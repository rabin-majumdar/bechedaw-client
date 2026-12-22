"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowLeft, Star } from "lucide-react";
import { useApi } from "@/lib/use-api";
import { authFetch } from "@/lib/api-client";
import { formatDate, formatPrice } from "@/lib/format";
import { btnOutline, btnPrimary, textareaClass } from "@/lib/styles";
import type { OrderDetail } from "@/lib/dashboard-types";
import { ConfirmDialog } from "../ConfirmDialog";
import { StatusBadge } from "../StatusBadge";

const card = "rounded-xl border border-border bg-card p-5";

export function BuyerOrderDetails({ id, basePath }: { id: string; basePath: string }) {
    const { data, loading, error, reload } = useApi<{ data: OrderDetail }>(`/orders/${id}`);
    const [busy, setBusy] = useState(false);
    const [confirm, setConfirm] = useState<null | "cancel" | "deliver">(null);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [showRefund, setShowRefund] = useState(false);
    const [reason, setReason] = useState("");

    async function run(fn: () => Promise<unknown>, success: string) {
        setBusy(true);
        try {
            await fn();
            toast.success(success);
            setConfirm(null);
            setShowRefund(false);
            reload();
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Something went wrong");
        } finally {
            setBusy(false);
        }
    }

    async function payNow() {
        setBusy(true);
        try {
            const res = await authFetch<{ data: { url: string } }>(`/orders/${id}/pay`, { method: "POST" });
            window.location.href = res.data.url;
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Could not start payment");
            setBusy(false);
        }
    }

    const back = (
        <Link href={basePath} className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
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
    const unpaid = o.status === "pending" && o.paymentStatus !== "paid";
    const canRefund =
        o.paymentStatus === "paid" &&
        ["confirmed", "shipped", "delivered"].includes(o.status) &&
        o.refundRequest?.status !== "requested";

    function submitReview() {
        if (rating < 1) return toast.error("Please select a star rating");
        if (comment.trim().length < 5) return toast.error("Please write at least 5 characters");
        run(
            () =>
                authFetch("/reviews", {
                    method: "POST",
                    body: JSON.stringify({ orderId: id, rating, comment: comment.trim() }),
                }),
            "Thank you for your review!"
        );
    }

    function submitRefund() {
        if (reason.trim().length < 5) return toast.error("Please explain the reason (at least 5 characters)");
        run(
            () =>
                authFetch(`/orders/${id}/refund-request`, {
                    method: "POST",
                    body: JSON.stringify({ reason: reason.trim() }),
                }),
            "Refund request submitted"
        );
    }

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
                                <Link href={`/listings/${o.listingId}`} className="font-semibold text-ink hover:text-primary">
                                    {o.listingSnapshot.title}
                                </Link>
                                <p className="text-lg font-bold text-primary">{formatPrice(o.amount)}</p>
                            </div>
                        </div>
                    </section>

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

                    {o.status === "delivered" &&
                        (o.review ? (
                            <section className={card}>
                                <h2 className="mb-2 font-semibold text-ink">Your review</h2>
                                <div className="mb-2 flex gap-0.5" aria-label={`${o.review.rating} out of 5`}>
                                    {[1, 2, 3, 4, 5].map((n) => (
                                        <Star key={n} className={`size-5 ${n <= o.review!.rating ? "fill-primary text-primary" : "text-border"}`} />
                                    ))}
                                </div>
                                <p className="text-sm text-muted-foreground">{o.review.comment}</p>
                            </section>
                        ) : (
                            <section className={card}>
                                <h2 className="mb-1 font-semibold text-ink">Leave a review</h2>
                                <p className="mb-4 text-sm text-muted-foreground">How was your experience with this seller?</p>
                                <div role="radiogroup" aria-label="Rating" className="mb-4 flex gap-1">
                                    {[1, 2, 3, 4, 5].map((n) => (
                                        <button
                                            key={n}
                                            type="button"
                                            onClick={() => setRating(n)}
                                            aria-label={`${n} star${n > 1 ? "s" : ""}`}
                                            aria-pressed={rating === n}
                                        >
                                            <Star className={`size-8 transition ${n <= rating ? "fill-primary text-primary" : "text-muted-foreground"}`} />
                                        </button>
                                    ))}
                                </div>
                                <textarea
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                    placeholder="Share details about the item and the seller..."
                                    className={textareaClass}
                                />
                                <button onClick={submitReview} disabled={busy} className={`${btnPrimary} mt-3`}>
                                    Submit review
                                </button>
                            </section>
                        ))}
                </div>

                <aside className="space-y-6">
                    <section className={card}>
                        <h2 className="mb-3 font-semibold text-ink">Actions</h2>
                        <div className="space-y-2">
                            {unpaid && (
                                <>
                                    <button onClick={payNow} disabled={busy} className={`${btnPrimary} w-full`}>Pay now</button>
                                    <button onClick={() => setConfirm("cancel")} className={`${btnOutline} w-full`}>Cancel order</button>
                                </>
                            )}
                            {o.status === "shipped" && (
                                <button onClick={() => setConfirm("deliver")} className={`${btnPrimary} w-full`}>Mark as Delivered</button>
                            )}
                            {canRefund && !showRefund && (
                                <button onClick={() => setShowRefund(true)} className={`${btnOutline} w-full`}>Request refund</button>
                            )}
                            {o.refundRequest?.status === "requested" && (
                                <p className="rounded-lg bg-clay px-3 py-2 text-sm text-ink">Your refund request is under review.</p>
                            )}
                            {!unpaid && o.status !== "shipped" && !canRefund && o.refundRequest?.status !== "requested" && (
                                <p className="text-sm text-muted-foreground">No actions available right now.</p>
                            )}
                        </div>
                        {showRefund && (
                            <div className="mt-4 space-y-2">
                                <textarea
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    placeholder="Why do you want a refund?"
                                    className={textareaClass}
                                />
                                <div className="flex gap-2">
                                    <button onClick={submitRefund} disabled={busy} className={btnPrimary}>Submit</button>
                                    <button onClick={() => setShowRefund(false)} className={btnOutline}>Close</button>
                                </div>
                            </div>
                        )}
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
                        <p className="text-sm text-muted-foreground">
                            {o.shippingAddress.address}, {o.shippingAddress.city}
                        </p>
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
                                    <dt className="text-muted-foreground">Amount</dt>
                                    <dd className="font-semibold">{formatPrice(o.payment.amount)}</dd>
                                </div>
                                <div className="flex justify-between gap-3">
                                    <dt className="text-muted-foreground">Date</dt>
                                    <dd>{formatDate(o.payment.createdAt)}</dd>
                                </div>
                            </dl>
                        ) : (
                            <p className="text-sm text-muted-foreground">No payment recorded yet.</p>
                        )}
                    </section>
                </aside>
            </div>

            <ConfirmDialog
                open={confirm === "cancel"}
                title="Cancel this order?"
                description="The unpaid order will be cancelled. You can place a new order any time while the item is available."
                confirmLabel="Cancel order"
                destructive
                loading={busy}
                onCancel={() => setConfirm(null)}
                onConfirm={() => run(() => authFetch(`/orders/${id}/cancel`, { method: "PATCH" }), "Order cancelled")}
            />
            <ConfirmDialog
                open={confirm === "deliver"}
                title="Confirm delivery?"
                description="Only confirm if you have received the item. After this you can leave a review for the seller."
                confirmLabel="Yes, I received it"
                loading={busy}
                onCancel={() => setConfirm(null)}
                onConfirm={() => run(() => authFetch(`/orders/${id}/deliver`, { method: "PATCH" }), "Marked as delivered")}
            />
        </div>
    );
}