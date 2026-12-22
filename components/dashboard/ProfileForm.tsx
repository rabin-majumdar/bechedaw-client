"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { authFetch } from "@/lib/api-client";
import { btnPrimary, inputClass, textareaClass } from "@/lib/styles";
import { UserAvatar } from "./UserAvatar";

export function ProfileForm() {
    const router = useRouter();
    const { data, isPending, refetch } = authClient.useSession();
    const [saving, setSaving] = useState(false);
    const [file, setFile] = useState<File | null>(null);

    if (isPending || !data?.user) return <div className="h-96 animate-pulse rounded-xl bg-clay" />;

    const user = data.user;
    const isSeller = (user.role as string) === "seller";
    const val = (k: string) => ((user as unknown as Record<string, unknown>)[k] as string | undefined) ?? "";

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const name = String(f.get("name") ?? "").trim();
        const phone = String(f.get("phone") ?? "").trim();
        const address = String(f.get("address") ?? "").trim();

        if (name.length < 2) return toast.error("Please enter your name");
        if (phone && !/^(?:\+?88)?01[3-9]\d{8}$/.test(phone)) {
            return toast.error("Enter a valid Bangladeshi mobile number, e.g. 01712345678");
        }

        const body: Record<string, string> = { name, phone, address };

        if (isSeller) {
            const businessName = String(f.get("businessName") ?? "").trim();
            const businessDescription = String(f.get("businessDescription") ?? "").trim();
            if (businessName.length < 2) return toast.error("Please enter your business name");
            if (businessDescription.length < 20) return toast.error("Business description must be at least 20 characters");
            body.businessName = businessName;
            body.businessDescription = businessDescription;
        }

        setSaving(true);
        try {
            if (file) {
                const up = new FormData();
                up.append("file", file);
                const res = await fetch("/api/upload", { method: "POST", body: up });
                const json = await res.json();
                if (!res.ok) throw new Error(json.message || "Image upload failed");
                body.image = json.url;
            }
            await authFetch("/users/me", { method: "PATCH", body: JSON.stringify(body) });
            await refetch();
            router.refresh();
            setFile(null);
            toast.success("Profile updated");
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Could not update profile");
        } finally {
            setSaving(false);
        }
    }

    const label = "mb-1.5 block text-sm font-medium text-ink";
    return (
        <form onSubmit={onSubmit} noValidate className="max-w-2xl space-y-5 rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-4">
                <UserAvatar name={user.name} image={file ? URL.createObjectURL(file) : user.image} size="size-16" />
                <div className="min-w-0 flex-1">
                    <label htmlFor="p-image" className={label}>Profile image</label>
                    <input
                        id="p-image"
                        type="file"
                        accept="image/*"
                        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                        className={`w-full ${inputClass} pt-1.5`}
                    />
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label htmlFor="p-name" className={label}>Full name</label>
                    <input id="p-name" name="name" defaultValue={user.name} className={`w-full ${inputClass}`} />
                </div>
                <div>
                    <label htmlFor="p-email" className={label}>Email</label>
                    <input id="p-email" value={user.email} disabled className={`w-full ${inputClass} opacity-60`} />
                </div>
                <div>
                    <label htmlFor="p-phone" className={label}>Phone</label>
                    <input id="p-phone" name="phone" defaultValue={val("phone")} placeholder="01712345678" className={`w-full ${inputClass}`} />
                </div>
                <div>
                    <label htmlFor="p-address" className={label}>Address</label>
                    <input id="p-address" name="address" defaultValue={val("address")} className={`w-full ${inputClass}`} />
                </div>
            </div>

            {isSeller && (
                <div className="space-y-4 border-t border-border pt-5">
                    <h2 className="font-semibold text-ink">Business information</h2>
                    <div>
                        <label htmlFor="p-bname" className={label}>Business name</label>
                        <input id="p-bname" name="businessName" defaultValue={val("businessName")} className={`w-full ${inputClass}`} />
                    </div>
                    <div>
                        <label htmlFor="p-bdesc" className={label}>Business description</label>
                        <textarea id="p-bdesc" name="businessDescription" defaultValue={val("businessDescription")} className={textareaClass} />
                    </div>
                </div>
            )}

            <button type="submit" disabled={saving} className={btnPrimary}>
                {saving ? "Saving..." : "Save changes"}
            </button>
        </form>
    );
}