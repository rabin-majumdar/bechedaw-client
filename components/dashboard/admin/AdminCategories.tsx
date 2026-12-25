"use client";

import { useEffect, useState } from "react";
import { ImagePlus, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useApi } from "@/lib/use-api";
import { authFetch } from "@/lib/api-client";
import { formatDate } from "@/lib/format";
import { btnOutline, btnPrimary, inputClass, textareaClass } from "@/lib/styles";
import type { AdminCategory } from "@/lib/dashboard-types";
import { ConfirmDialog } from "../ConfirmDialog";
import { DataTable, type Column } from "../DataTable";
import { StatusBadge } from "../StatusBadge";

const iconBtn = `${btnOutline} size-9 !p-0`;

function CategoryForm({
    category,
    onClose,
    onSaved,
}: {
    category: AdminCategory | null;
    onClose: () => void;
    onSaved: () => void;
}) {
    const [saving, setSaving] = useState(false);
    const [file, setFile] = useState<File | null>(null);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [onClose]);

    async function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const name = String(f.get("name") ?? "").trim();
        const description = String(f.get("description") ?? "").trim();
        const isActive = f.get("isActive") === "on";

        if (name.length < 2) return toast.error("Category name must be at least 2 characters");
        if (name.length > 50) return toast.error("Category name is too long (max 50)");
        if (description.length > 300) return toast.error("Description is too long (max 300)");
        if (file && !file.type.startsWith("image/")) return toast.error("Please choose an image file");
        if (file && file.size > 5 * 1024 * 1024) return toast.error("Image must be under 5MB");

        setSaving(true);
        try {
            let image = category?.image ?? "";
            if (file) {
                const up = new FormData();
                up.append("file", file);
                const res = await fetch("/api/upload", { method: "POST", body: up });
                const json = await res.json();
                if (!res.ok) throw new Error(json.message || "Image upload failed");
                image = json.url;
            }
            await authFetch(category ? `/categories/${category._id}` : "/categories", {
                method: category ? "PUT" : "POST",
                body: JSON.stringify({ name, description, image, isActive }),
            });
            toast.success(category ? "Category updated" : "Category created");
            onSaved();
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Could not save category");
            setSaving(false);
        }
    }

    const label = "mb-1.5 block text-sm font-medium text-ink";
    const preview = file ? URL.createObjectURL(file) : category?.image;

    return (
        <div
            className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cat-title"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <form onSubmit={submit} noValidate className="max-h-[90vh] w-full max-w-md space-y-4 overflow-y-auto rounded-xl border border-border bg-card p-6 shadow-xl">
                <h2 id="cat-title" className="text-lg font-semibold text-ink">
                    {category ? "Edit category" : "Add category"}
                </h2>
                <div>
                    <label htmlFor="cat-name" className={label}>Name</label>
                    <input id="cat-name" name="name" defaultValue={category?.name} className={`w-full ${inputClass}`} />
                </div>
                <div>
                    <label htmlFor="cat-desc" className={label}>Description</label>
                    <textarea id="cat-desc" name="description" defaultValue={category?.description} className={textareaClass} />
                </div>
                <div>
                    <p className={label}>Image</p>
                    <div className="flex items-center gap-3">
                        <div className="flex size-16 items-center justify-center overflow-hidden rounded-xl border border-border bg-clay text-muted-foreground">
                            {preview ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={preview} alt="" className="size-full object-cover" />
                            ) : (
                                <ImagePlus className="size-6" />
                            )}
                        </div>
                        <input
                            type="file"
                            accept="image/*"
                            aria-label="Category image"
                            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                            className={`min-w-0 flex-1 ${inputClass} pt-1.5`}
                        />
                    </div>
                </div>
                <label className="flex items-center gap-2 text-sm font-medium text-ink">
                    <input
                        type="checkbox"
                        name="isActive"
                        defaultChecked={category?.isActive ?? true}
                        className="size-4 accent-[#C2410C]"
                    />
                    Active (visible on the marketplace)
                </label>
                <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={onClose} disabled={saving} className={btnOutline}>Cancel</button>
                    <button type="submit" disabled={saving} className={btnPrimary}>
                        {saving ? "Saving..." : category ? "Save changes" : "Create category"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export function AdminCategories() {
    const { data, loading, error, reload } = useApi<{ data: AdminCategory[] }>("/categories/admin/all");
    const [dialog, setDialog] = useState<{ category: AdminCategory | null } | null>(null);
    const [target, setTarget] = useState<AdminCategory | null>(null);
    const [busy, setBusy] = useState(false);

    async function remove() {
        if (!target) return;
        setBusy(true);
        try {
            await authFetch(`/categories/${target._id}`, { method: "DELETE" });
            toast.success("Category deleted");
            setTarget(null);
            reload();
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Could not delete category");
        } finally {
            setBusy(false);
        }
    }

    const columns: Column<AdminCategory>[] = [
        {
            key: "category",
            header: "Category",
            cell: (c) => (
                <div className="flex items-center gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-clay text-muted-foreground">
                        {c.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={c.image} alt="" className="size-full object-cover" />
                        ) : (
                            <ImagePlus className="size-5" />
                        )}
                    </div>
                    <span className="font-medium text-ink">{c.name}</span>
                </div>
            ),
        },
        {
            key: "desc",
            header: "Description",
            cell: (c) => <span className="line-clamp-2 max-w-64 text-muted-foreground">{c.description || "N/A"}</span>,
        },
        { key: "count", header: "Listings", cell: (c) => c.listingCount },
        { key: "status", header: "Status", cell: (c) => <StatusBadge status={c.isActive ? "active" : "inactive"} /> },
        { key: "date", header: "Created", cell: (c) => <span className="text-muted-foreground">{formatDate(c.createdAt)}</span> },
        {
            key: "actions",
            header: "Actions",
            cell: (c) => (
                <div className="flex gap-2">
                    <button onClick={() => setDialog({ category: c })} className={iconBtn} aria-label={`Edit ${c.name}`}>
                        <Pencil className="size-4" />
                    </button>
                    <button
                        onClick={() => setTarget(c)}
                        disabled={c.listingCount > 0}
                        title={c.listingCount > 0 ? `Cannot delete: ${c.listingCount} listing(s) use this category. Deactivate it instead.` : undefined}
                        className={`${iconBtn} text-destructive disabled:opacity-40`}
                        aria-label={`Delete ${c.name}`}
                    >
                        <Trash2 className="size-4" />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-4">
            <div className="flex justify-end">
                <button onClick={() => setDialog({ category: null })} className={btnPrimary}>
                    <Plus className="size-4" /> Add category
                </button>
            </div>

            {error ? (
                <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">{error}</p>
            ) : (
                <DataTable
                    columns={columns}
                    rows={data?.data ?? []}
                    loading={loading}
                    emptyTitle="No categories yet"
                    emptyText="Add your first category so sellers can organize their listings."
                />
            )}

            {dialog && (
                <CategoryForm
                    key={dialog.category?._id ?? "new"}
                    category={dialog.category}
                    onClose={() => setDialog(null)}
                    onSaved={() => {
                        setDialog(null);
                        reload();
                    }}
                />
            )}

            <ConfirmDialog
                open={!!target}
                title="Delete this category?"
                description={`"${target?.name ?? ""}" will be permanently deleted. Categories that have listings cannot be deleted.`}
                confirmLabel="Delete category"
                destructive
                loading={busy}
                onCancel={() => setTarget(null)}
                onConfirm={remove}
            />
        </div>
    );
}