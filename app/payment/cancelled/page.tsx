import Link from "next/link";
import { XCircle } from "lucide-react";
import { btnOutline, btnPrimary } from "@/lib/styles";

export const metadata = { title: "Payment Not Completed | Bechedaw.com" };

const messages: Record<string, string> = {
    unavailable: "This item was just sold to another buyer. If your card was charged, the payment has been refunded.",
    failed: "We could not verify your payment. If money was deducted, it will be returned or the order confirmed shortly.",
    invalid: "The payment link was not valid.",
};

export default async function PaymentCancelledPage({
    searchParams,
}: {
    searchParams: Promise<{ reason?: string }>;
}) {
    const { reason } = await searchParams;
    const text = (reason && messages[reason]) || "Your payment was cancelled and you have not been charged.";

    return (
        <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-5 px-4 py-16 text-center">
            <span className="flex size-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
                <XCircle className="size-9" />
            </span>
            <h1 className="text-3xl font-bold text-ink">Payment not completed</h1>
            <p className="text-muted-foreground">{text}</p>
            <div className="flex flex-wrap justify-center gap-3">
                <Link href="/listings" className={`${btnPrimary} h-11 px-6`}>Browse listings</Link>
                <Link href="/" className={`${btnOutline} h-11 px-6`}>Back to Home</Link>
            </div>
        </div>
    );
}