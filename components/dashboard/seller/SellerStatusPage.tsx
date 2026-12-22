"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Clock, XCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { btnOutline, btnPrimary } from "@/lib/styles";
import { Logo } from "@/components/layout/Logo";

export function SellerStatusPage({ status, name }: { status: string; name: string }) {
    const router = useRouter();
    const rejected = status === "rejected";

    async function logout() {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/");
                    router.refresh();
                },
            },
        });
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 py-12 text-center">
            <Logo />
            <span
                className={`flex size-16 items-center justify-center rounded-2xl ${rejected ? "bg-destructive/10 text-destructive" : "bg-clay text-ink"
                    }`}
            >
                {rejected ? <XCircle className="size-9" /> : <Clock className="size-9" />}
            </span>
            <div className="max-w-md space-y-2">
                <h1 className="text-2xl font-bold text-ink">
                    {rejected ? "Seller application not approved" : "Your seller account is under review"}
                </h1>
                <p className="text-muted-foreground">
                    {rejected
                        ? `Hi ${name}, your seller application was not approved. You can update your business details and apply again.`
                        : `Hi ${name}, an admin is reviewing your account. You can create listings and manage sales as soon as it is approved. We will notify you.`}
                </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
                {rejected ? (
                    <Link href="/become-seller" className={btnPrimary}>Apply again</Link>
                ) : (
                    <Link href="/become-seller" className={btnPrimary}>View application</Link>
                )}
                <Link href="/listings" className={btnOutline}>Browse listings</Link>
                <button onClick={logout} className={btnOutline}>Logout</button>
            </div>
        </div>
    );
}