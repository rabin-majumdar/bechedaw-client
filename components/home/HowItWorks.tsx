import { ShieldCheck, Star, Tag, UserPlus } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

const steps = [
    { icon: UserPlus, title: "Create your account", text: "Sign up as a Buyer or a Seller in under a minute." },
    { icon: Tag, title: "List or browse", text: "Post what you no longer need, or find great pre-owned deals nearby." },
    { icon: ShieldCheck, title: "Pay securely", text: "Complete a protected transaction through our payment gateway." },
    { icon: Star, title: "Receive and review", text: "Get your product, confirm delivery and rate the seller." },
];

export function HowItWorks() {
    return (
        <section className="bg-clay/50 py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <SectionHeader
                    eyebrow="Simple by design"
                    title="How Bechedaw.com Works"
                    description="Four easy steps from sign-up to a happy handover."
                />
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {steps.map(({ icon: Icon, title, text }, i) => (
                        <Reveal key={title} delay={i * 0.08} className="h-full">
                            <div className="stitch relative h-full rounded-xl bg-card p-6">
                                <span className="absolute right-4 top-3 text-4xl font-extrabold text-clay">0{i + 1}</span>
                                <span className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                    <Icon className="size-6" />
                                </span>
                                <h3 className="mb-2 text-lg font-semibold text-ink">{title}</h3>
                                <p className="text-sm text-muted-foreground">{text}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}