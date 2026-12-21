"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Clock, LogIn, ShieldCheck, Store, XCircle, type LucideIcon } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { authFetch } from "@/lib/api-client";
import { btnOutline, btnPrimary, inputClass, textareaClass } from "@/lib/styles";

interface Application {
    _id: string;
    status: "pending" | "approved" | "rejected";
    businessName: string;
    rejectionReason?: string;
}

function Notice({
    icon: Icon,
    title,
    text,
    children,
}: {
    icon: LucideIcon;
    title: string;
    text: string;
    children?: React.ReactNode;
}) {
    return (
        <div className="stitch flex flex-col items-center gap-3 rounded-xl bg-card px-6 py-12 text-center">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-clay text-ink">
                <Icon className="size-7" />
            </span>
            <h2 className="text-xl font-semibold text-ink">{title}</h2>
            <p className="max-w-md text-sm text-muted-foreground">{text}</p>
            {children}
        </div>
    );
}

export function BecomeSellerPanel() {
    const router = useRouter();
    const { data, isPending } = authClient.useSession();
    const user = data?.user;
    const userId = user?.id;

    const [application, setApplication] = useState<Application | null>(null);
    const [loaded, setLoaded] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [nidFile, setNidFile] = useState<File | null>(null);

    useEffect(() => {
        if (!userId) return;
        let cancelled = false;
        authFetch<{ data: Application | null }>("/seller-applications/me")
            .then((r) => {
                if (!cancelled) setApplication(r.data);
            })
            .catch(() => { })
            .finally(() => {
                if (!cancelled) setLoaded(true);
            });
        return () => {
            cancelled = true;
        };
    }, [userId]);

    async function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const businessName = String(form.get("businessName") ?? "").trim();
        const businessDescription = String(form.get("businessDescription") ?? "").trim();

        if (businessName.length < 2) return toast.error("Please enter your business name");
        if (businessDescription.length < 20) {
            return toast.error("Business description must be at least 20 characters");
        }
        if (!nidFile) return toast.error("Please upload your NID or business document");

        setSubmitting(true);
        try {
            const upload = new FormData();
            upload.append("file", nidFile);
            const up = await fetch("/api/upload", { method: "POST", body: upload });
            const upData = await up.json();
            if (!up.ok) throw new Error(upData.message || "Document upload failed");

            const res = await authFetch<{ data: Application; message: string }>("/seller-applications", {
                method: "POST",
                body: JSON.stringify({ businessName, businessDescription, nidOrDocument: upData.url }),
            });
            setApplication(res.data);
            toast.success(res.message);
            router.refresh();
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Something went wrong");
        } finally {
            setSubmitting(false);
        }
    }

    if (isPending || (user && !loaded)) {
        return <div className="h-96 animate-pulse rounded-xl bg-clay" />;
    }

    if (!user) {
        return (
            <Notice icon={LogIn} title="Login required" text="Please log in or create an account to apply as a seller.">
                <div className="flex gap-2 pt-2">
                    <Link href="/login" className={btnOutline}>Login</Link>
                    <Link href="/register" className={btnPrimary}>Register</Link>
                </div>
            </Notice>
        );
    }

    const role = user.role as string;

    if (role === "admin") {
        return (
            <Notice icon={ShieldCheck} title="Administrator account" text="Admins manage the marketplace and cannot apply as sellers." />
        );
    }

    if (role === "seller" && user.sellerStatus === "approved") {
        return (
            <Notice icon={Store} title="You are an approved seller" text="You can create listings and manage orders from your seller dashboard.">
                <Link href="/dashboard/seller" className={`${btnPrimary} mt-2`}>Go to Seller Dashboard</Link>
            </Notice>
        );
    }

    if (application?.status === "pending") {
        return (
            <Notice
                icon={Clock}
                title="Application under review"
                text={`Your application for "${application.businessName}" was submitted. We will notify you as soon as an admin reviews it.`}
            />
        );
    }

    const label = "mb-1.5 block text-sm font-medium text-ink";
    return (
        <div className="space-y-5">
            {application?.status === "rejected" && (
                <div className="flex gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4">
                    <XCircle className="mt-0.5 size-5 shrink-0 text-destructive" />
                    <div className="text-sm">
                        <p className="font-semibold text-destructive">Your previous application was rejected</p>
                        <p className="text-muted-foreground">
                            {application.rejectionReason || "No reason was provided."} You can update your details and apply again.
                        </p>
                    </div>
                </div>
            )}
            {role === "seller" && user.sellerStatus === "pending" && !application && (
                <p className="rounded-xl border border-border bg-clay/50 p-4 text-sm text-ink">
                    Your seller account is waiting for approval. Submit your business details below so an admin can review it.
                </p>
            )}

            <form onSubmit={submit} className="space-y-4 rounded-xl border border-border bg-card p-6">
                <div>
                    <label htmlFor="bs-name" className={label}>Business name</label>
                    <input id="bs-name" name="businessName" className={`w-full ${inputClass}`} />
                </div>
                <div>
                    <label htmlFor="bs-desc" className={label}>Business description</label>
                    <textarea id="bs-desc" name="businessDescription" className={textareaClass}
                        placeholder="What do you plan to sell? Tell us about your business." />
                </div>
                <div>
                    <label htmlFor="bs-doc" className={label}>NID or business document (image)</label>
                    <input id="bs-doc" type="file" accept="image/*"
                        onChange={(e) => setNidFile(e.target.files?.[0] ?? null)}
                        className={`w-full ${inputClass} pt-1.5`} />
                    <p className="mt-1 text-xs text-muted-foreground">
                        Max 5MB. For demo accounts, use a sample or blurred image instead of a real ID.
                    </p>
                </div>
                <button type="submit" disabled={submitting} className={`${btnPrimary} w-full`}>
                    {submitting ? "Submitting..." : "Submit application"}
                </button>
            </form>
        </div>
    );
}