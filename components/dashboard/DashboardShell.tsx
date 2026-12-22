"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, LogOut, Menu, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { navByRole, type DashboardRole } from "@/lib/dashboard-nav";
import { Logo } from "@/components/layout/Logo";
import { NotificationBell } from "./NotificationBell";
import { UserAvatar } from "./UserAvatar";

export function DashboardShell({
    role,
    user,
    children,
}: {
    role: DashboardRole;
    user: { name: string; email: string; image?: string | null };
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const [openedAt, setOpenedAt] = useState<string | null>(null);
    const mobileOpen = openedAt === pathname;
    const items = navByRole[role];

    async function logout() {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/");
                    router.refresh();
                },
            },
        });
    }

    const sidebar = (
        <div className="flex h-full flex-col bg-ink text-white">
            <div className="flex h-16 shrink-0 items-center border-b border-white/10 px-5">
                <Logo light />
            </div>
            <p className="px-5 pb-2 pt-5 text-xs font-semibold uppercase tracking-widest text-white/50">
                {role} dashboard
            </p>
            <nav className="flex-1 space-y-1 overflow-y-auto px-3" aria-label="Dashboard">
                {items.map(({ href, label, icon: Icon, exact }) => {
                    const active = exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
                    return (
                        <Link
                            key={href}
                            href={href}
                            aria-current={active ? "page" : undefined}
                            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${active ? "bg-primary text-white" : "text-white/80 hover:bg-white/10 hover:text-white"
                                }`}
                        >
                            <Icon className="size-5" />
                            {label}
                        </Link>
                    );
                })}
            </nav>
            <div className="space-y-1 border-t border-white/10 p-3">
                <Link href="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/80 transition hover:bg-white/10">
                    <ArrowLeft className="size-5" /> Back to site
                </Link>
                <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/80 transition hover:bg-white/10">
                    <LogOut className="size-5" /> Logout
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-background">
            <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">{sidebar}</aside>

            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                            onClick={() => setOpenedAt(null)}
                        />
                        <motion.aside
                            initial={{ x: -280 }}
                            animate={{ x: 0 }}
                            exit={{ x: -280 }}
                            transition={{ type: "tween", duration: 0.2 }}
                            className="fixed inset-y-0 left-0 z-50 w-64 lg:hidden"
                        >
                            <button
                                onClick={() => setOpenedAt(null)}
                                aria-label="Close menu"
                                className="absolute right-3 top-4 z-10 text-white/80"
                            >
                                <X className="size-5" />
                            </button>
                            {sidebar}
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            <div className="lg:pl-64">
                <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur sm:px-6">
                    <button
                        onClick={() => setOpenedAt(pathname)}
                        aria-label="Open menu"
                        className="flex size-10 items-center justify-center rounded-xl border border-border bg-card lg:hidden"
                    >
                        <Menu className="size-5" />
                    </button>
                    <p className="hidden text-sm text-muted-foreground sm:block">
                        Welcome back, <span className="font-semibold text-ink">{user.name.split(" ")[0]}</span>
                    </p>
                    <div className="ml-auto flex items-center gap-3">
                        <NotificationBell />
                        <div className="flex items-center gap-3 border-l border-border pl-3">
                            <UserAvatar name={user.name} image={user.image} />
                            <div className="hidden min-w-0 sm:block">
                                <p className="truncate text-sm font-semibold leading-tight text-ink">{user.name}</p>
                                <p className="truncate text-xs capitalize text-muted-foreground">{role}</p>
                            </div>
                        </div>
                    </div>
                </header>
                <main className="p-4 sm:p-6">{children}</main>
            </div>
        </div>
    );
}