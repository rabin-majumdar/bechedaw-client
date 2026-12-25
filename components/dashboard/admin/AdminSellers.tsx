"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, Search } from "lucide-react";
import { toast } from "sonner";
import { useApi } from "@/lib/use-api";
import { authFetch } from "@/lib/api-client";
import { formatDate } from "@/lib/format";
import { btnOutline, inputClass } from "@/lib/styles";
import type { AdminUser, ApplicationItem, Paged } from "@/lib/dashboard-types";
import { ConfirmDialog } from "../ConfirmDialog";
import { DataTable, PageControls, type Column } from "../DataTable";
import { ReasonDialog } from "../ReasonDialog";
import { StatusBadge } from "../StatusBadge";
import { UserAvatar } from "../UserAvatar";

const small = `${btnOutline} px-3 py-1.5`;
const errorBox = "rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive";

type AccountAction = { type: "approve" | "reject" | "suspend" | "ban" | "unban"; user: AdminUser };

const accountCopy = {
    approve: { title: "Approve this seller?", text: "They will be able to create listings and manage sales.", label: "Approve", done: "Seller approved" },
    reject: { title: "Reject this seller?", text: "They will not be able to sell. You can add a reason.", label: "Reject", done: "Seller rejected" },
    suspend: { title: "Suspend this seller?", text: "Their seller access is removed until you approve them again.", label: "Suspend", done: "Seller suspended" },
    ban: { title: "Ban this seller?", text: "The whole account is blocked. You can unban at any time.", label: "Ban", done: "Seller banned" },
    unban: { title: "Unban this seller?", text: "They will be able to use their account again.", label: "Unban", done: "Seller unbanned" },
} as const;

function SellerAccounts() {
    const [page, setPage] = useState(1);
    const [status, setStatus] = useState("");
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");
    const [action, setAction] = useState<AccountAction | null>(null);
    const [busy, setBusy] = useState(false);

    const params = new URLSearchParams({ role: "seller", page: String(page), limit: "10" });
    if (status) params.set("sellerStatus", status);
    if (query) params.set("search", query);
    const { data, loading, error, reload } = useApi<Paged<AdminUser>>(`/admin/users?${params}`);

    async function run(reason?: string) {
        if (!action) return;
        setBusy(true);
        try {
            const id = action.user._id;
            const t = action.type;
            if (t === "ban" || t === "unban") {
                await authFetch(`/admin/users/${id}/ban`, { method: "PATCH", body: JSON.stringify({ isBanned: t === "ban" }) });
            } else {
                await authFetch(`/admin/users/${id}/seller-status`, {
                    method: "PATCH",
                    body: JSON.stringify({
                        sellerStatus: t === "approve" ? "approved" : "rejected",
                        ...(reason ? { reason } : {}),
                    }),
                });
            }
            toast.success(accountCopy[t].done);
            setAction(null);
            reload();
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Action failed");
        } finally {
            setBusy(false);
        }
    }

    const columns: Column<AdminUser>[] = [
        {
            key: "seller",
            header: "Seller",
            cell: (u) => (
                <div className="flex items-center gap-3">
                    <UserAvatar name={u.name} image={u.image} />
                    <div className="min-w-0">
                        <p className="max-w-44 truncate font-medium text-ink">{u.name}</p>
                        <p className="max-w-44 truncate text-xs text-muted-foreground">{u.email}</p>
                    </div>
                </div>
            ),
        },
        {
            key: "business",
            header: "Business",
            cell: (u) => <span className="line-clamp-1 max-w-40">{u.businessName || <span className="text-muted-foreground">Not provided</span>}</span>,
        },
        {
            key: "status",
            header: "Seller status",
            cell: (u) => (
                <div className="flex flex-wrap gap-1.5">
                    <StatusBadge status={u.sellerStatus ?? "pending"} />
                    {u.isBanned && <StatusBadge status="banned" />}
                </div>
            ),
        },
        { key: "joined", header: "Joined", cell: (u) => <span className="text-muted-foreground">{formatDate(u.createdAt)}</span> },
        {
            key: "actions",
            header: "Actions",
            cell: (u) => (
                <div className="flex flex-wrap gap-2">
                    <Link href={`/dashboard/admin/users/${u._id}`} className={small}>Listings & sales</Link>
                    {u.sellerStatus !== "approved" && (
                        <button onClick={() => setAction({ type: "approve", user: u })} className={small}>Approve</button>
                    )}
                    {u.sellerStatus === "pending" && (
                        <button onClick={() => setAction({ type: "reject", user: u })} className={small}>Reject</button>
                    )}
                    {u.sellerStatus === "approved" && (
                        <button onClick={() => setAction({ type: "suspend", user: u })} className={small}>Suspend</button>
                    )}
                    <button onClick={() => setAction({ type: u.isBanned ? "unban" : "ban", user: u })} className={small}>
                        {u.isBanned ? "Unban" : "Ban"}
                    </button>
                </div>
            ),
        },
    ];

    const current = action ? accountCopy[action.type] : null;
    const needsReason = action?.type === "reject" || action?.type === "suspend";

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
                        placeholder="Search sellers..."
                        aria-label="Search sellers"
                        className={`${inputClass} w-64 pl-9`}
                    />
                </form>
                <select
                    value={status}
                    onChange={(e) => {
                        setStatus(e.target.value);
                        setPage(1);
                    }}
                    aria-label="Filter by seller status"
                    className={`${inputClass} capitalize`}
                >
                    <option value="">All statuses</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                </select>
            </div>

            {error ? (
                <p className={errorBox}>{error}</p>
            ) : (
                <>
                    <DataTable columns={columns} rows={data?.data ?? []} loading={loading} emptyTitle="No sellers found" />
                    <PageControls page={page} totalPages={data?.pagination.totalPages ?? 1} onChange={setPage} />
                </>
            )}

            <ConfirmDialog
                open={!!action && !needsReason}
                title={current?.title ?? ""}
                description={action ? `${action.user.name}. ${current?.text}` : ""}
                confirmLabel={current?.label}
                destructive={action?.type === "ban"}
                loading={busy}
                onCancel={() => setAction(null)}
                onConfirm={() => run()}
            />
            <ReasonDialog
                open={!!action && needsReason}
                title={current?.title ?? ""}
                description={action ? `${action.user.name}. ${current?.text}` : ""}
                confirmLabel={current?.label}
                destructive
                loading={busy}
                onCancel={() => setAction(null)}
                onConfirm={(reason) => run(reason)}
            />
        </div>
    );
}

function Applications() {
    const [page, setPage] = useState(1);
    const [status, setStatus] = useState("pending");
    const [target, setTarget] = useState<{ app: ApplicationItem; type: "approve" | "reject" } | null>(null);
    const [busy, setBusy] = useState(false);

    const { data, loading, error, reload } = useApi<Paged<ApplicationItem>>(
        `/seller-applications?page=${page}&limit=8${status ? `&status=${status}` : ""}`
    );

    async function run(reason?: string) {
        if (!target) return;
        setBusy(true);
        try {
            await authFetch(`/seller-applications/${target.app._id}/review`, {
                method: "PATCH",
                body: JSON.stringify({
                    status: target.type === "approve" ? "approved" : "rejected",
                    ...(reason ? { reason } : {}),
                }),
            });
            toast.success(target.type === "approve" ? "Application approved" : "Application rejected");
            setTarget(null);
            reload();
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Action failed");
        } finally {
            setBusy(false);
        }
    }

    const columns: Column<ApplicationItem>[] = [
        {
            key: "applicant",
            header: "Applicant",
            cell: (a) => (
                <div className="flex items-center gap-3">
                    <UserAvatar name={a.applicant?.name ?? "?"} image={a.applicant?.image} />
                    <div className="min-w-0">
                        <p className="max-w-40 truncate font-medium text-ink">{a.applicant?.name ?? "Deleted user"}</p>
                        <p className="max-w-40 truncate text-xs text-muted-foreground">{a.applicant?.email}</p>
                    </div>
                </div>
            ),
        },
        {
            key: "business",
            header: "Business",
            cell: (a) => (
                <div className="max-w-64">
                    <p className="font-medium text-ink">{a.businessName}</p>
                    <p className="line-clamp-2 text-xs text-muted-foreground" title={a.businessDescription}>{a.businessDescription}</p>
                </div>
            ),
        },
        {
            key: "doc",
            header: "Document",
            cell: (a) => (
                <a
                    href={a.nidOrDocument}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                    View <ExternalLink className="size-3.5" />
                </a>
            ),
        },
        { key: "date", header: "Submitted", cell: (a) => <span className="text-muted-foreground">{formatDate(a.createdAt)}</span> },
        {
            key: "status",
            header: "Status",
            cell: (a) => (
                <div>
                    <StatusBadge status={a.status} />
                    {a.status === "rejected" && a.rejectionReason && (
                        <p className="mt-1 max-w-40 text-xs text-muted-foreground">{a.rejectionReason}</p>
                    )}
                </div>
            ),
        },
        {
            key: "actions",
            header: "Actions",
            cell: (a) =>
                a.status === "pending" ? (
                    <div className="flex gap-2">
                        <button onClick={() => setTarget({ app: a, type: "approve" })} className={small}>Approve</button>
                        <button onClick={() => setTarget({ app: a, type: "reject" })} className={small}>Reject</button>
                    </div>
                ) : (
                    <span className="text-xs text-muted-foreground">Reviewed</span>
                ),
        },
    ];

    return (
        <div className="space-y-4">
            <select
                value={status}
                onChange={(e) => {
                    setStatus(e.target.value);
                    setPage(1);
                }}
                aria-label="Filter by application status"
                className={`${inputClass} capitalize`}
            >
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="">All applications</option>
            </select>

            {error ? (
                <p className={errorBox}>{error}</p>
            ) : (
                <>
                    <DataTable
                        columns={columns}
                        rows={data?.data ?? []}
                        loading={loading}
                        emptyTitle="No applications"
                        emptyText={status === "pending" ? "There are no applications waiting for review." : undefined}
                    />
                    <PageControls page={page} totalPages={data?.pagination.totalPages ?? 1} onChange={setPage} />
                </>
            )}

            <ConfirmDialog
                open={target?.type === "approve"}
                title="Approve this application?"
                description={`${target?.app.businessName ?? ""} will become an approved seller and the applicant will be notified.`}
                confirmLabel="Approve"
                loading={busy}
                onCancel={() => setTarget(null)}
                onConfirm={() => run()}
            />
            <ReasonDialog
                open={target?.type === "reject"}
                title="Reject this application?"
                description="The applicant will be notified. Adding a reason helps them improve and apply again."
                confirmLabel="Reject"
                destructive
                loading={busy}
                onCancel={() => setTarget(null)}
                onConfirm={(reason) => run(reason)}
            />
        </div>
    );
}

export function AdminSellers() {
    const [tab, setTab] = useState<"accounts" | "applications">("accounts");
    const pending = useApi<Paged<ApplicationItem>>("/seller-applications?status=pending&limit=1");
    const pendingCount = pending.data?.pagination.total ?? 0;

    const tabClass = (active: boolean) =>
        `flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${active ? "bg-ink text-white" : "bg-card text-ink border border-border hover:bg-accent"
        }`;

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap gap-2" role="tablist">
                <button role="tab" aria-selected={tab === "accounts"} onClick={() => setTab("accounts")} className={tabClass(tab === "accounts")}>
                    Seller accounts
                </button>
                <button role="tab" aria-selected={tab === "applications"} onClick={() => setTab("applications")} className={tabClass(tab === "applications")}>
                    Applications
                    {pendingCount > 0 && (
                        <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-white">{pendingCount}</span>
                    )}
                </button>
            </div>
            {tab === "accounts" ? <SellerAccounts /> : <Applications />}
        </div>
    );
}