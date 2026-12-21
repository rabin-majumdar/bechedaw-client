import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { btnOutline, btnPrimary } from "@/lib/styles";

export const metadata = { title: "Access Denied | Bechedaw.com" };

export default function UnauthorizedPage() {
    return (
        <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-5 px-4 py-16 text-center">
            <span className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <ShieldAlert className="size-8" />
            </span>
            <h1 className="text-3xl font-bold text-ink">Access denied</h1>
            <p className="text-muted-foreground">
                You do not have permission to view this page. If you think this is a mistake,
                try logging in with a different account.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
                <Link href="/" className={`${btnPrimary} h-11 px-6`}>Back to Home</Link>
                <Link href="/login" className={`${btnOutline} h-11 px-6`}>Login</Link>
            </div>
        </div>
    );
}