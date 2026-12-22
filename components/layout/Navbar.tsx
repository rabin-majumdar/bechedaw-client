"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
    LayoutDashboard, LogOut, Menu, Package, Search, ShoppingBag, UserCog, X,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { btnOutline, btnPrimary } from "@/lib/styles";
import { Logo } from "./Logo";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/listings", label: "Browse Listings" },
    { href: "/categories", label: "Categories" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
];

function getAccountLinks(role: string) {
    const base = `/dashboard/${role}`;
    return [
        { href: base, label: "Dashboard", icon: LayoutDashboard },
        ...(role === "seller"
            ? [{ href: "/dashboard/seller/listings", label: "My Listings", icon: Package }]
            : []),
        ...(role !== "admin"
            ? [{
                href: role === "seller" ? "/dashboard/seller/purchases" : "/dashboard/user/orders",
                label: "My Orders",
                icon: ShoppingBag,
            }]
            : []),
        { href: `${base}/profile`, label: "Profile Settings", icon: UserCog },
    ];
}

function SearchBar({ className = "", onDone }: { className?: string; onDone?: () => void }) {
    const router = useRouter();
    const [q, setQ] = useState("");

    function submit(e: React.FormEvent) {
        e.preventDefault();
        const term = q.trim();
        router.push(term ? `/listings?search=${encodeURIComponent(term)}` : "/listings");
        onDone?.();
    }

    return (
        <form onSubmit={submit} className={`relative ${className}`} role="search">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search listings..."
                aria-label="Search listings"
                className="h-10 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
        </form>
    );
}

function Avatar({ name, image }: { name: string; image?: string | null }) {
    if (image) {
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={image} alt={name} className="size-9 rounded-full border border-border object-cover" />;
    }
    return (
        <span className="flex size-9 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">
            {name.charAt(0).toUpperCase()}
        </span>
    );
}

function UserMenu() {
    const router = useRouter();
    const { data, isPending } = authClient.useSession();
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function onDown(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        }
        function onKey(e: KeyboardEvent) {
            if (e.key === "Escape") setOpen(false);
        }
        document.addEventListener("mousedown", onDown);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("mousedown", onDown);
            document.removeEventListener("keydown", onKey);
        };
    }, []);

    if (isPending) return <div className="size-9 animate-pulse rounded-full bg-clay" />;

    if (!data?.user) {
        return (
            <div className="flex items-center gap-2">
                <Link href="/login" className={btnOutline}>Login</Link>
                <Link href="/register" className={btnPrimary}>Register</Link>
            </div>
        );
    }

    const user = data.user;
    const role = (user.role as string) || "user";
    const links = getAccountLinks(role);

    async function logout() {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    setOpen(false);
                    router.push("/");
                    router.refresh();
                },
            },
        });
    }

    return (
        <div ref={ref} className="relative">
            <button
                onClick={() => setOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={open}
                aria-label="Open user menu"
                className="rounded-full ring-offset-2 transition focus-visible:outline-2 focus-visible:outline-ring"
            >
                <Avatar name={user.name} image={user.image} />
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.15 }}
                        role="menu"
                        className="absolute right-0 mt-2 w-64 overflow-hidden rounded-xl border border-border bg-popover shadow-lg"
                    >
                        <div className="border-b border-border px-4 py-3">
                            <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
                            <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                            <span className="mt-2 inline-block rounded-md bg-clay px-2 py-0.5 text-xs font-medium capitalize text-ink">
                                {role}
                                {role === "seller" && user.sellerStatus === "pending" ? " · pending approval" : ""}
                            </span>
                        </div>
                        <div className="p-1">
                            {links.map(({ href, label, icon: Icon }) => (
                                <Link
                                    key={href}
                                    href={href}
                                    role="menuitem"
                                    onClick={() => setOpen(false)}
                                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition hover:bg-accent"
                                >
                                    <Icon className="size-4 text-muted-foreground" />
                                    {label}
                                </Link>
                            ))}
                            <button
                                onClick={logout}
                                role="menuitem"
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-destructive transition hover:bg-accent"
                            >
                                <LogOut className="size-4" />
                                Logout
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const { data } = authClient.useSession();
    const [openedAt, setOpenedAt] = useState<string | null>(null);

    const mobileOpen = openedAt === pathname;

    const user = data?.user;
    const role = user ? (user.role as string) || "user" : null;

    async function mobileLogout() {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    setOpenedAt(null);
                    router.push("/");
                    router.refresh();
                },
            },
        });
    }
    if (pathname.startsWith("/dashboard")) return null;
    return (
        <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6">
                <Logo />

                <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
                    {navLinks.map(({ href, label }) => {
                        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
                        return (
                            <Link
                                key={href}
                                href={href}
                                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${active ? "bg-clay text-ink" : "text-foreground/80 hover:bg-accent hover:text-ink"
                                    }`}
                            >
                                {label}
                            </Link>
                        );
                    })}
                </nav>

                <SearchBar className="ml-auto hidden w-64 lg:block" />

                <div className="ml-auto flex items-center gap-2 lg:ml-0">
                    <div className="hidden lg:block">
                        <UserMenu />
                    </div>
                    <button
                        onClick={() => setOpenedAt(mobileOpen ? null : pathname)}
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                        aria-expanded={mobileOpen}
                        className="flex size-10 items-center justify-center rounded-xl border border-border bg-card lg:hidden"
                    >
                        {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden border-t border-border bg-background lg:hidden"
                    >
                        <div className="space-y-4 px-4 py-4 sm:px-6">
                            <SearchBar onDone={() => setOpenedAt(null)} />
                            <nav className="grid gap-1" aria-label="Mobile">
                                {navLinks.map(({ href, label }) => (
                                    <Link key={href} href={href} className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-accent">
                                        {label}
                                    </Link>
                                ))}
                            </nav>

                            {user && role ? (
                                <div className="space-y-1 border-t border-border pt-4">
                                    <div className="flex items-center gap-3 px-3 pb-2">
                                        <Avatar name={user.name} image={user.image} />
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
                                            <p className="truncate text-xs capitalize text-muted-foreground">
                                                {role}
                                                {role === "seller" && user.sellerStatus === "pending" ? " · pending approval" : ""}
                                            </p>
                                        </div>
                                    </div>
                                    {getAccountLinks(role).map(({ href, label, icon: Icon }) => (
                                        <Link key={href} href={href} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-accent">
                                            <Icon className="size-4 text-muted-foreground" />
                                            {label}
                                        </Link>
                                    ))}
                                    <button
                                        onClick={mobileLogout}
                                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-destructive hover:bg-accent"
                                    >
                                        <LogOut className="size-4" />
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 gap-2 border-t border-border pt-4">
                                    <Link href="/login" className={btnOutline}>Login</Link>
                                    <Link href="/register" className={btnPrimary}>Register</Link>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}