import { BadgeCheck, Bot, ClipboardCheck, Lock, Users } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

const benefits = [
    { icon: BadgeCheck, title: "Verified Sellers", text: "Every seller is reviewed and approved by our team before selling." },
    { icon: ClipboardCheck, title: "Moderated Listings", text: "Listings go live only after an admin approves them." },
    { icon: Lock, title: "Secure Payments", text: "Payments are verified on our servers, never on trust alone." },
    { icon: Users, title: "Community Reviews", text: "Honest buyer ratings build a trusted seller score." },
    { icon: Bot, title: "AI Shopping Assistant", text: "Describe what you need and get matching listings instantly." },
];

export function WhyChoose() {
    return (
        <section className="bg-ink py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <SectionHeader
                    light
                    eyebrow="Built on trust"
                    title="Why Choose Bechedaw.com?"
                    description="We replaced scattered social media groups with one safe, searchable marketplace."
                />
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
                    {benefits.map(({ icon: Icon, title, text }, i) => (
                        <Reveal key={title} delay={i * 0.06} className="h-full">
                            <div className="h-full rounded-xl border border-white/15 bg-white/5 p-5 transition hover:bg-white/10">
                                <span className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                    <Icon className="size-5" />
                                </span>
                                <h3 className="mb-1 font-semibold text-white">{title}</h3>
                                <p className="text-sm text-white/75">{text}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}