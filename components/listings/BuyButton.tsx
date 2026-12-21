"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { btnOutline, btnPrimary } from "@/lib/styles";

export function BuyButton({
    listingId,
    sellerId,
    status,
}: {
    listingId: string;
    sellerId?: string;
    status: string;
}) {
    const { data, isPending } = authClient.useSession();
    const blocked = (text: string) => (
        <button type="button" disabled className={`${btnOutline} h-12 w-full text-base`}>
            {text}
        </button>
    );

    if (status === "sold") return blocked("Sold out");
    if (isPending) return <div className="h-12 w-full animate-pulse rounded-xl bg-clay" />;

    const user = data?.user;
    if (!user) {
        return (
            <Link href="/login" className={`${btnPrimary} h-12 w-full text-base`}>
                Login to Buy
            </Link>
        );
    }
    if (user.id === sellerId) return blocked("This is your listing");
    if ((user.role as string) === "admin") return blocked("Admins cannot purchase");

    return (
        <Link href={`/checkout/${listingId}`} className={`${btnPrimary} h-12 w-full text-base`}>
            <ShoppingBag className="size-5" /> Buy Now
        </Link>
    );
}