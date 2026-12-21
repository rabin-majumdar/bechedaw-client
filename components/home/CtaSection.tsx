import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { btnLight } from "@/lib/styles";
import { Reveal } from "./Reveal";

export function CtaSection() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <Reveal>
                <div className="rounded-2xl bg-primary p-3">
                    <div className="flex flex-col items-center gap-6 rounded-xl border-2 border-dashed border-white/50 px-6 py-12 text-center">
                        <h2 className="max-w-2xl text-3xl font-bold text-white sm:text-4xl">
                            Got something you no longer need? Turn it into cash.
                        </h2>
                        <p className="max-w-xl text-white/90">
                            List your pre-owned items in minutes and reach buyers in your community.
                        </p>
                        <Link href="/become-seller" className={`${btnLight} h-12 px-6 text-base`}>
                            Start Selling <ArrowRight className="size-5" />
                        </Link>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}