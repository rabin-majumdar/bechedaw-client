import { BadgeCheck, ClipboardCheck, Lock, Search, ShieldCheck, ShoppingBag, Store } from "lucide-react";
import { Reveal } from "@/components/home/Reveal";
import { SectionHeader } from "@/components/home/SectionHeader";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata = { title: "About Us | Bechedaw.com" };

const fixes = [
    { icon: BadgeCheck, problem: "Unverified sellers", solution: "Every seller is reviewed and approved by an admin before they can sell." },
    { icon: Search, problem: "Chaotic social media groups", solution: "One searchable marketplace with category, price, condition and location filters." },
    { icon: Lock, problem: "Risky cash transfers", solution: "Secure online payments, verified on our servers before an order is confirmed." },
    { icon: ClipboardCheck, problem: "No accountability", solution: "Moderated listings, buyer reviews, seller ratings and full admin oversight." },
];

const roles = [
    { icon: ShoppingBag, title: "Buyers", text: "Browse approved listings, pay securely, track orders and leave honest reviews." },
    { icon: Store, title: "Sellers", text: "Apply once, get verified, then list products and manage orders from a dedicated dashboard." },
    { icon: ShieldCheck, title: "Admins", text: "Review sellers and listings, manage users and keep the community safe." },
];

export default function AboutPage() {
    return (
        <>
            <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">About us</p>
                <h1 className="text-4xl font-extrabold text-ink sm:text-5xl">
                    A trusted home for <span className="text-primary">pre-owned goods</span>
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
                    Bechedaw.com is a community marketplace where people buy and sell pre-owned products
                    with confidence. We built it to replace scattered social media groups with one safe,
                    organized and searchable place.
                </p>
            </section>

            <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
                <SectionHeader
                    eyebrow="Why we exist"
                    title="Problems we set out to fix"
                    description="Buying second-hand through informal channels is risky. Here is how Bechedaw.com changes that."
                />
                <div className="grid gap-6 sm:grid-cols-2">
                    {fixes.map(({ icon: Icon, problem, solution }, i) => (
                        <Reveal key={problem} delay={i * 0.06} className="h-full">
                            <div className="stitch flex h-full gap-4 rounded-xl bg-card p-6">
                                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                    <Icon className="size-6" />
                                </span>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground line-through">{problem}</p>
                                    <p className="mt-1 font-semibold text-ink">{solution}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="bg-ink py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <SectionHeader light eyebrow="Our community" title="Built for three kinds of people" />
                    <div className="grid gap-5 md:grid-cols-3">
                        {roles.map(({ icon: Icon, title, text }, i) => (
                            <Reveal key={title} delay={i * 0.08} className="h-full">
                                <div className="h-full rounded-xl border border-white/15 bg-white/5 p-6">
                                    <span className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                        <Icon className="size-5" />
                                    </span>
                                    <h3 className="mb-1 text-lg font-semibold text-white">{title}</h3>
                                    <p className="text-sm text-white/75">{text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <CtaSection />
        </>
    );
}