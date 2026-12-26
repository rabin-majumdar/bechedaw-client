"use client";

import { startTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { btnOutline, btnPrimary } from "@/lib/styles";

export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    const router = useRouter();
    function retry() {
        startTransition(() => {
            router.refresh();
            reset();
        });
    }

    return (
        <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-5 px-4 py-16 text-center">
            <h1 className="text-3xl font-bold text-ink">Something went wrong</h1>
            <p className="text-muted-foreground">
                We could not complete your request. Please try again, or head back to the homepage.
            </p>
            {error.digest && (
                <p className="text-xs text-muted-foreground">
                    Error reference: <span className="font-mono">{error.digest}</span>
                </p>
            )}
            <div className="flex flex-wrap justify-center gap-3">
                <button onClick={retry} className={`${btnPrimary} h-11 px-6`}>Try again</button>
                <Link href="/" className={`${btnOutline} h-11 px-6`}>Back to Home</Link>
            </div>
        </div>
    );
}