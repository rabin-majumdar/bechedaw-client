"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { btnPrimary } from "@/lib/styles";
import { Logo } from "./Logo";
import { usePathname } from "next/navigation";

function XIcon({ className = "size-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
    );
}

function FacebookIcon({ className = "size-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
            <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
        </svg>
    );
}

const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/listings", label: "Browse Listings" },
    { href: "/categories", label: "Categories" },
    { href: "/become-seller", label: "Become a Seller" },
];

const infoLinks = [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/terms", label: "Terms & Conditions" },
];

function handleSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = String(new FormData(form).get("email") ?? "").trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast.error("Please enter a valid email address");
    toast.success("Thanks for subscribing!");
    form.reset();
}

export function Footer() {
    const pathname = usePathname();
    if (pathname.startsWith("/dashboard")) return null;
    const linkClass = "text-sm text-white/75 transition hover:text-white";

    return (
        <footer className="mt-20 bg-ink text-white">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-4">
                    <Logo light />
                    <p className="text-sm leading-relaxed text-white/75">
                        Your trusted community marketplace for pre-owned goods. Verified sellers,
                        moderated listings and secure payments, all in one place.
                    </p>
                    <div className="flex items-center gap-3">
                        <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="Bechedaw on X"
                            className="flex size-9 items-center justify-center rounded-full border border-white/20 transition hover:bg-primary hover:border-primary">
                            <XIcon className="size-4" />
                        </a>
                        <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Bechedaw on Facebook"
                            className="flex size-9 items-center justify-center rounded-full border border-white/20 transition hover:bg-primary hover:border-primary">
                            <FacebookIcon className="size-4" />
                        </a>
                    </div>
                </div>

                <div>
                    <h3 className="mb-4 text-base font-semibold">Quick Links</h3>
                    <ul className="space-y-2.5">
                        {quickLinks.map((l) => (
                            <li key={l.href}><Link href={l.href} className={linkClass}>{l.label}</Link></li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="mb-4 text-base font-semibold">Company</h3>
                    <ul className="space-y-2.5">
                        {infoLinks.map((l) => (
                            <li key={l.href}><Link href={l.href} className={linkClass}>{l.label}</Link></li>
                        ))}
                    </ul>
                    <ul className="mt-6 space-y-2.5 text-sm text-white/75">
                        <li className="flex items-center gap-2"><MapPin className="size-4 shrink-0" /> Dhaka, Bangladesh</li>
                        <li className="flex items-center gap-2"><Mail className="size-4 shrink-0" /> support@bechedaw.com</li>
                        <li className="flex items-center gap-2"><Phone className="size-4 shrink-0" /> +880 1700-000000</li>
                    </ul>
                </div>

                <div>
                    <h3 className="mb-4 text-base font-semibold">Stay in the loop</h3>
                    <p className="mb-4 text-sm text-white/75">
                        Get fresh listings and marketplace tips in your inbox.
                    </p>
                    <form onSubmit={handleSubscribe} className="space-y-2" noValidate>
                        <input
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            aria-label="Email address"
                            className="h-10 w-full rounded-xl border border-white/20 bg-white/10 px-3 text-sm text-white placeholder:text-white/50 outline-none focus:border-white/60"
                        />
                        <button type="submit" className={`${btnPrimary} w-full`}>Subscribe</button>
                    </form>
                </div>
            </div>

            <div className="border-t border-white/10">
                <p className="mx-auto max-w-7xl px-4 py-5 text-center text-sm text-white/60 sm:px-6">
                    © {new Date().getFullYear()} Bechedaw.com. All rights reserved.
                </p>
            </div>
        </footer>
    );
}