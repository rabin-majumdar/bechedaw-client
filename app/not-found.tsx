import Link from "next/link";
import { btnOutline, btnPrimary } from "@/lib/styles";

export default function NotFound() {
    return (
        <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-5 px-4 py-16 text-center">
            <p className="font-heading text-8xl font-extrabold text-primary">404</p>
            <h1 className="text-3xl font-bold text-ink">This page went missing</h1>
            <p className="text-muted-foreground">
                The page you are looking for does not exist, or it may have been moved or sold.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
                <Link href="/" className={`${btnPrimary} h-11 px-6`}>Back to Home</Link>
                <Link href="/listings" className={`${btnOutline} h-11 px-6`}>Browse Listings</Link>
            </div>
        </div>
    );
}