"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ImagePlus, X } from "lucide-react";
import { useApi } from "@/lib/use-api";
import { authFetch } from "@/lib/api-client";
import { btnOutline, btnPrimary, inputClass, textareaClass } from "@/lib/styles";
import type { Category } from "@/lib/types";
import type { SellerListing } from "@/lib/dashboard-types";

const MAX_IMAGES = 5;
const MAX_SIZE = 5 * 1024 * 1024;
const conditions = [
    { value: "new", label: "New" },
    { value: "like-new", label: "Like New" },
    { value: "used", label: "Used" },
    { value: "refurbished", label: "Refurbished" },
];

interface ImageItem {
    id: string;
    preview: string;
    url?: string;
    file?: File;
}

function FormBody({ listing, categories }: { listing?: SellerListing; categories: Category[] }) {
    const router = useRouter();
    const fileInput = useRef<HTMLInputElement>(null);
    const [saving, setSaving] = useState(false);
    const [items, setItems] = useState<ImageItem[]>(
        (listing?.images ?? []).map((url, i) => ({ id: `old-${i}`, preview: url, url }))
    );

    function addFiles(e: React.ChangeEvent<HTMLInputElement>) {
        const files = Array.from(e.target.files ?? []);
        e.target.value = "";
        const room = MAX_IMAGES - items.length;
        if (files.length > room) toast.error(`You can add ${Math.max(room, 0)} more image(s). Maximum is ${MAX_IMAGES}.`);

        const added: ImageItem[] = [];
        for (const file of files.slice(0, Math.max(room, 0))) {
            if (!file.type.startsWith("image/")) {
                toast.error(`${file.name} is not an image`);
                continue;
            }
            if (file.size > MAX_SIZE) {
                toast.error(`${file.name} is larger than 5MB`);
                continue;
            }
            added.push({ id: `new-${crypto.randomUUID()}`, preview: URL.createObjectURL(file), file });
        }
        if (added.length) setItems((cur) => [...cur, ...added]);
    }

    function removeImage(item: ImageItem) {
        if (item.file) URL.revokeObjectURL(item.preview);
        setItems((cur) => cur.filter((i) => i.id !== item.id));
    }

    function makeCover(item: ImageItem) {
        setItems((cur) => [item, ...cur.filter((i) => i.id !== item.id)]);
    }

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const title = String(f.get("title") ?? "").trim();
        const description = String(f.get("description") ?? "").trim();
        const categoryId = String(f.get("categoryId") ?? "");
        const condition = String(f.get("condition") ?? "");
        const location = String(f.get("location") ?? "").trim();
        const price = Number(f.get("price"));

        if (title.length < 5) return toast.error("Title must be at least 5 characters");
        if (description.length < 20) return toast.error("Description must be at least 20 characters");
        if (!categoryId) return toast.error("Please select a category");
        if (!condition) return toast.error("Please select the item condition");
        if (!Number.isFinite(price) || price <= 0) return toast.error("Price must be greater than 0");
        if (location.length < 2) return toast.error("Please enter the item location");
        if (items.length < 1) return toast.error("Please add at least one image");

        setSaving(true);
        try {
            const images: string[] = [];
            for (const item of items) {
                if (item.url) {
                    images.push(item.url);
                    continue;
                }
                const up = new FormData();
                up.append("file", item.file!);
                const res = await fetch("/api/upload", { method: "POST", body: up });
                const json = await res.json();
                if (!res.ok) throw new Error(json.message || "Image upload failed");
                images.push(json.url);
            }

            const res = await authFetch<{ message: string }>(
                listing ? `/listings/${listing._id}` : "/listings",
                {
                    method: listing ? "PUT" : "POST",
                    body: JSON.stringify({ title, description, categoryId, condition, price, location, images }),
                }
            );
            toast.success(res.message);
            router.push("/dashboard/seller/listings");
            router.refresh();
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Could not save listing");
        } finally {
            setSaving(false);
        }
    }

    const label = "mb-1.5 block text-sm font-medium text-ink";
    return (
        <form onSubmit={onSubmit} noValidate className="grid gap-6 lg:grid-cols-[1fr_24rem]">
            <div className="space-y-4 rounded-xl border border-border bg-card p-6">
                <div>
                    <label htmlFor="l-title" className={label}>Title</label>
                    <input id="l-title" name="title" defaultValue={listing?.title} placeholder="e.g. iPhone 12 128GB Blue" className={`w-full ${inputClass}`} />
                </div>
                <div>
                    <label htmlFor="l-desc" className={label}>Description</label>
                    <textarea
                        id="l-desc"
                        name="description"
                        defaultValue={listing?.description}
                        placeholder="Describe the item, its condition, accessories and why you are selling."
                        className={`${textareaClass} min-h-40`}
                    />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label htmlFor="l-cat" className={label}>Category</label>
                        <select id="l-cat" name="categoryId" defaultValue={listing?.categoryId ?? ""} className={`w-full ${inputClass}`}>
                            <option value="">Select category</option>
                            {categories.map((c) => (
                                <option key={c._id} value={c._id}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="l-cond" className={label}>Condition</label>
                        <select id="l-cond" name="condition" defaultValue={listing?.condition ?? ""} className={`w-full ${inputClass}`}>
                            <option value="">Select condition</option>
                            {conditions.map((c) => (
                                <option key={c.value} value={c.value}>{c.label}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="l-price" className={label}>Price (৳)</label>
                        <input id="l-price" name="price" type="number" min={1} step="1" defaultValue={listing?.price} className={`w-full ${inputClass}`} />
                    </div>
                    <div>
                        <label htmlFor="l-loc" className={label}>Location</label>
                        <input id="l-loc" name="location" defaultValue={listing?.location} placeholder="e.g. Dhaka" className={`w-full ${inputClass}`} />
                    </div>
                </div>
            </div>

            <div className="h-fit space-y-4 rounded-xl border border-border bg-card p-6">
                <div>
                    <p className={label}>Images ({items.length}/{MAX_IMAGES})</p>
                    <p className="text-xs text-muted-foreground">The first image is the cover. Max 5MB each.</p>
                </div>

                <div className="grid grid-cols-3 gap-2">
                    {items.map((item, i) => (
                        <div key={item.id} className="group relative aspect-square overflow-hidden rounded-lg border border-border bg-clay">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={item.preview} alt={`Listing image ${i + 1}`} className="size-full object-cover" />
                            {i === 0 ? (
                                <span className="absolute bottom-1 left-1 rounded bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-white">Cover</span>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => makeCover(item)}
                                    className="absolute bottom-1 left-1 rounded bg-ink/80 px-1.5 py-0.5 text-[10px] font-semibold text-white opacity-0 transition group-hover:opacity-100 focus:opacity-100"
                                >
                                    Make cover
                                </button>
                            )}
                            <button
                                type="button"
                                onClick={() => removeImage(item)}
                                aria-label={`Remove image ${i + 1}`}
                                className="absolute right-1 top-1 flex size-6 items-center justify-center rounded-full bg-ink/80 text-white"
                            >
                                <X className="size-3.5" />
                            </button>
                        </div>
                    ))}
                    {items.length < MAX_IMAGES && (
                        <button
                            type="button"
                            onClick={() => fileInput.current?.click()}
                            className="stitch flex aspect-square flex-col items-center justify-center gap-1 rounded-lg bg-background text-xs text-muted-foreground transition hover:bg-accent"
                        >
                            <ImagePlus className="size-6" />
                            Add
                        </button>
                    )}
                </div>
                <input ref={fileInput} type="file" accept="image/*" multiple onChange={addFiles} className="hidden" />

                {listing && (
                    <p className="rounded-lg bg-clay px-3 py-2 text-xs text-ink">
                        Saving changes sends this listing back to the admin for review before it goes live again.
                    </p>
                )}

                <div className="flex gap-2">
                    <button type="submit" disabled={saving} className={`${btnPrimary} flex-1`}>
                        {saving ? "Saving..." : listing ? "Save changes" : "Submit for approval"}
                    </button>
                    <Link href="/dashboard/seller/listings" className={btnOutline}>Cancel</Link>
                </div>
            </div>
        </form>
    );
}

export function ListingForm({ listingId }: { listingId?: string }) {
    const cats = useApi<{ data: Category[] }>("/categories");
    const existing = useApi<{ data: SellerListing }>(listingId ? `/listings/mine/${listingId}` : null);

    if (cats.loading || existing.loading) return <div className="h-96 animate-pulse rounded-xl bg-clay" />;

    if (cats.error || existing.error) {
        return (
            <div className="space-y-3">
                <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
                    {existing.error ?? cats.error}
                </p>
                <Link href="/dashboard/seller/listings" className={btnOutline}>Back to my listings</Link>
            </div>
        );
    }

    return <FormBody listing={existing.data?.data} categories={cats.data?.data ?? []} />;
}