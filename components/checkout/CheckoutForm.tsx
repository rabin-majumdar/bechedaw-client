"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Lock } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { authFetch } from "@/lib/api-client";
import { btnOutline, btnPrimary, inputClass } from "@/lib/styles";

export function CheckoutForm({ listingId, sellerId }: { listingId: string; sellerId?: string }) {
    const { data, isPending } = authClient.useSession();
    const [loading, setLoading] = useState(false);

    if (isPending) return <div className="h-80 animate-pulse rounded-xl bg-clay" />;

    const user = data?.user;
    if (!user) {
        return (
            <div className="stitch space-y-4 rounded-xl bg-card p-6 text-center">
                <p className="font-semibold text-ink">Please log in to continue</p>
                <div className="flex justify-center gap-2">
                    <Link href="/login" className={btnOutline}>Login</Link>
                    <Link href="/register" className={btnPrimary}>Register</Link>
                </div>
            </div>
        );
    }
    if ((user.role as string) === "admin" || user.id === sellerId) {
        return (
            <div className="stitch rounded-xl bg-card p-6 text-center text-sm text-muted-foreground">
                {user.id === sellerId ? "You cannot buy your own listing." : "Administrators cannot purchase items."}
            </div>
        );
    }

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const shippingAddress = {
            fullName: String(f.get("fullName") ?? "").trim(),
            phone: String(f.get("phone") ?? "").trim(),
            address: String(f.get("address") ?? "").trim(),
            city: String(f.get("city") ?? "").trim(),
        };

        if (shippingAddress.fullName.length < 2) return toast.error("Please enter your full name");
        if (!/^(?:\+?88)?01[3-9]\d{8}$/.test(shippingAddress.phone)) {
            return toast.error("Enter a valid Bangladeshi mobile number, e.g. 01712345678");
        }
        if (shippingAddress.address.length < 8) return toast.error("Please enter your full address");
        if (shippingAddress.city.length < 2) return toast.error("Please enter your city");

        setLoading(true);
        try {
            const res = await authFetch<{ data: { url: string } }>("/orders/checkout", {
                method: "POST",
                body: JSON.stringify({ listingId, shippingAddress }),
            });
            window.location.href = res.data.url;
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Could not start payment");
            setLoading(false);
        }
    }

    const label = "mb-1.5 block text-sm font-medium text-ink";
    return (
        <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-ink">Shipping details</h2>
            <div>
                <label htmlFor="fullName" className={label}>Full name</label>
                <input id="fullName" name="fullName" defaultValue={user.name} className={`w-full ${inputClass}`} />
            </div>
            <div>
                <label htmlFor="phone" className={label}>Mobile number</label>
                <input id="phone" name="phone" placeholder="01712345678" className={`w-full ${inputClass}`} />
            </div>
            <div>
                <label htmlFor="address" className={label}>Full address</label>
                <input id="address" name="address" placeholder="House, road, area" className={`w-full ${inputClass}`} />
            </div>
            <div>
                <label htmlFor="city" className={label}>City</label>
                <input id="city" name="city" className={`w-full ${inputClass}`} />
            </div>
            <button type="submit" disabled={loading} className={`${btnPrimary} h-12 w-full text-base`}>
                <Lock className="size-4" />
                {loading ? "Redirecting to secure payment..." : "Continue to payment"}
            </button>
            <p className="text-center text-xs text-muted-foreground">
                You will be redirected to Stripe to complete your payment securely.
            </p>
        </form>
    );
}