"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { toast } from "sonner";
import { useApi } from "@/lib/use-api";
import { authFetch } from "@/lib/api-client";
import { formatDate } from "@/lib/format";
import { btnOutline, inputClass } from "@/lib/styles";
import type { AdminUser, Paged } from "@/lib/dashboard-types";
import { ConfirmDialog } from "../ConfirmDialog";
import { DataTable, PageControls, type Column } from "../DataTable";
import { StatusBadge } from "../StatusBadge";
import { UserAvatar } from "../UserAvatar";

type Action = { type: "ban" | "unban" | "promote"; user: AdminUser };

const copy = {
    ban: {
        title: "Ban this user?",
        text: "They will no longer be able to use their account. You can unban them at any time.",
        label: "Ban user",
        done: "User banned",
        destructive: true,
    },
    unban: {
        title: "Unban this user?",
        text: "They will be able to use their account again.",
        label: "Unban user",
        done: "User unbanned",
        destructive: false,
    },
    promote: {
        title: "Promote to seller?",
        text: "This user will become an approved seller and can start creating listings immediately.",
        label: "Promote",
        done: "User promoted to seller",
        destructive: false,
    },
} as const;

export function AdminUsers() {
    const [page, setPage] = useState(1);
    const [role, setRole] = useState("");
    const [banned, setBanned] = useState("");
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");
    const [action, setAction] = useState<Action | null>(null);
    const [busy, setBusy] = useState(false);

    const params = new URLSearchParams({ page: String(page), limit: "10" });
    if (role) params.set("role", role);
    if (banned) params.set("banned", banned);
    if (query) params.set("search", query);
    const { data, loading, error, reload } = useApi<Paged<AdminUser>>(`/admin/users?${params}`);

    async function run() {
        if (!action) return;
        setBusy(true);
        try {
            const id = action.user._id;
            if (action.type === "promote") {
                await authFetch(`/admin/users/${id}/promote`, { method: "PATCH" });
            } else {
                await authFetch(`/admin/users/${id}/ban`, {
                    method: "PATCH",
                    body: JSON.stringify({ isBanned: action.type === "ban" }),
                });
            }
            toast.success(copy[action.type].done);
            setAction(null);
            reload();
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Action failed");
        } finally {
            setBusy(false);
        }
    }

    const small = `${btnOutline} px-3 py-1.5`;

    const columns: Column<AdminUser>[] = [
        {
            key: "user",
            header: "User",
            cell: (u) => (
                <div className="flex items-center gap-3">
                    <UserAvatar name={u.name} image={u.image} />
                    <div className="min-w-0">
                        <p className="max-w-48 truncate font-medium text-ink">{u.name}</p>
                        <p className="max-w-48 truncate text-xs text-muted-foreground">{u.email}</p>
                    </div>
                </div>
            ),
        },
        {
            key: "role",
            header: "Role",
            cell: (u) => (
                <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-sm capitalize">{u.role}</span>
                    {u.role === "seller" && u.sellerStatus && <StatusBadge status={u.sellerStatus} />}
                </div>
            ),
        },
        {
            key: "status",
            header: "Account",
            cell: (u) => <StatusBadge status={u.isBanned ? "banned" : "active"} />,
        },
        { key: "joined", header: "Joined", cell: (u) => <span className="text-muted-foreground">{formatDate(u.createdAt)}</span> },
        {
            key: "actions",
            header: "Actions",
            cell: (u) => (
                <div className="flex flex-wrap gap-2">
                    <Link href={`/dashboard/admin/users/${u._id}`} className={small}>View</Link>
                    {u.role !== "admin" && (
                        <button onClick={() => setAction({ type: u.isBanned ? "unban" : "ban", user: u })} className={small}>
                            {u.isBanned ? "Unban" : "Ban"}
                        </button>
                    )}
                    {(u.role === "user" || (u.role === "seller" && u.sellerStatus !== "approved")) && !u.isBanned && (
                        <button onClick={() => setAction({ type: "promote", user: u })} className={small}>
                            Promote to seller
                        </button>
                    )}
                </div>
            ),
        },
    ];

    const current = action ? copy[action.type] : null;

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        setQuery(search.trim());
                        setPage(1);
                    }}
                    className="relative"
                    role="search"
                >
                    <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name or email..."
                        aria-label="Search users"
                        className={`${inputClass} w-72 pl-9`}
                    />
                </form>
                <select
                    value={role}
                    onChange={(e) => {
                        setRole(e.target.value);
                        setPage(1);
                    }}
                    aria-label="Filter by role"
                    className={`${inputClass} capitalize`}
                >
                    <option value="">All roles</option>
                    <option value="user">Buyers (user)</option>
                    <option value="seller">Sellers</option>
                    <option value="admin">Admins</option>
                </select>
                <select
                    value={banned}
                    onChange={(e) => {
                        setBanned(e.target.value);
                        setPage(1);
                    }}
                    aria-label="Filter by account status"
                    className={inputClass}
                >
                    <option value="">All accounts</option>
                    <option value="false">Active</option>
                    <option value="true">Banned</option>
                </select>
            </div>

            {error ? (
                <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">{error}</p>
            ) : (
                <>
                    <DataTable
                        columns={columns}
                        rows={data?.data ?? []}
                        loading={loading}
                        emptyTitle="No users found"
                        emptyText="Try changing your search or filters."
                    />
                    <PageControls page={page} totalPages={data?.pagination.totalPages ?? 1} onChange={setPage} />
                </>
            )}

            <ConfirmDialog
                open={!!action}
                title={current?.title ?? ""}
                description={action ? `${action.user.name} (${action.user.email}). ${current?.text}` : ""}
                confirmLabel={current?.label}
                destructive={current?.destructive}
                loading={busy}
                onCancel={() => setAction(null)}
                onConfirm={run}
            />
        </div>
    );
}