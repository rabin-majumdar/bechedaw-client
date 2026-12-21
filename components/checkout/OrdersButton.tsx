"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { btnPrimary } from "@/lib/styles";

export function OrdersButton() {
    const { data } = authClient.useSession();
    const href =
        (data?.user?.role as string) === "seller" ? "/dashboard/seller/purchases" : "/dashboard/user/orders";
    return <Link href={href} className={`${btnPrimary} h-11 px-6`}>View my orders</Link>;
}