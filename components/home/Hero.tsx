"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Armchair, ArrowRight, BadgeCheck, Bike, Lock, ShieldCheck, Smartphone } from "lucide-react";
import { btnOutline, btnPrimary } from "@/lib/styles";

const cards = [
    { icon: Smartphone, title: "iPhone 12 128GB", meta: "Like new · Dhaka", price: "৳42,000", pos: "left-0 top-4 -rotate-6", delay: 0 },
    { icon: Armchair, title: "Wooden Dining Set", meta: "Used · Gazipur", price: "৳18,000", pos: "right-0 top-32 rotate-3", delay: 0.6 },
    { icon: Bike, title: "Honda CB Shine 125", meta: "Used · Dhaka", price: "৳95,000", pos: "bottom-0 left-12 rotate-2", delay: 1.2 },
];

const trust = [
    { icon: BadgeCheck, label: "Verified sellers" },
    { icon: ShieldCheck, label: "Moderated listings" },
    { icon: Lock, label: "Secure payments" },
];

export function Hero() {
    return (
        <section className="relative overflow-hidden">
            <div className="absolute -right-32 -top-32 size-112 rounded-full bg-clay" aria-hidden="true" />

            <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="space-y-6"
                >
                    <span className="stitch inline-block rounded-full bg-card px-4 py-1.5 text-sm font-medium text-ink">
                        Pre-owned, trusted. Your community marketplace.
                    </span>
                    <h1 className="text-4xl font-extrabold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
                        Give good things a <span className="text-primary">second home.</span>
                    </h1>
                    <p className="max-w-xl text-lg text-muted-foreground">
                        Bechedaw.com is a community marketplace for pre-owned goods. Verified sellers,
                        moderated listings and secure payments, so you can buy and sell with confidence.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <Link href="/become-seller" className={`${btnPrimary} h-12 px-6 text-base`}>
                            Start Selling <ArrowRight className="size-5" />
                        </Link>
                        <Link href="/listings" className={`${btnOutline} h-12 px-6 text-base`}>
                            Explore Listings
                        </Link>
                    </div>
                    <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
                        {trust.map(({ icon: Icon, label }) => (
                            <li key={label} className="flex items-center gap-2 text-sm font-medium text-ink">
                                <Icon className="size-4 text-primary" /> {label}
                            </li>
                        ))}
                    </ul>
                </motion.div>

                <div className="relative mx-auto hidden h-104 w-full max-w-md lg:block" aria-hidden="true">
                    {cards.map(({ icon: Icon, title, meta, price, pos, delay }) => (
                        <motion.div
                            key={title}
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
                            className={`absolute w-64 rounded-xl border border-border bg-card p-4 shadow-lg ${pos}`}
                        >
                            <div className="flex items-center gap-3">
                                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-clay text-ink">
                                    <Icon className="size-6" />
                                </span>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold text-ink">{title}</p>
                                    <p className="text-xs text-muted-foreground">{meta}</p>
                                </div>
                            </div>
                            <span className="price-tag mt-3 inline-block bg-primary py-1 pl-3 pr-5 text-sm font-bold text-primary-foreground">
                                {price}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}