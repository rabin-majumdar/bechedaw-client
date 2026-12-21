import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { btnOutline } from "@/lib/styles";
import { OrdersButton } from "@/components/checkout/OrdersButton";

export const metadata = { title: "Payment Successful | Bechedaw.com" };

export default async function PaymentSuccessPage({
    searchParams,
}: {
    searchParams: Promise<{ order?: string }>;
}) {
    const { order } = await searchParams;

    return (
        <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-5 px-4 py-16 text-center">
            <span className="flex size-16 items-center justify-center rounded-2xl bg-success/10 text-success">
                <CheckCircle2 className="size-9" />
            </span>
            <h1 className="text-3xl font-bold text-ink">Payment successful</h1>
            <p className="text-muted-foreground">
                Thank you! Your order is confirmed and the seller has been notified.
            </p>
            {order && (
                <p className="rounded-lg bg-clay px-4 py-2 text-sm text-ink">
                    Order ID: <span className="font-mono font-semibold">{order}</span>
                </p>
            )}
            <div className="flex flex-wrap justify-center gap-3">
                <OrdersButton />
                <Link href="/listings" className={`${btnOutline} h-11 px-6`}>Keep browsing</Link>
            </div>
        </div>
    );
}