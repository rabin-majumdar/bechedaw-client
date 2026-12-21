import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionHeader({
    eyebrow,
    title,
    description,
    href,
    hrefLabel,
    light = false,
}: {
    eyebrow: string;
    title: string;
    description?: string;
    href?: string;
    hrefLabel?: string;
    light?: boolean;
}) {
    return (
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
                <p className={`mb-2 text-sm font-semibold uppercase tracking-widest ${light ? "text-white/70" : "text-primary"}`}>
                    {eyebrow}
                </p>
                <h2 className={`text-3xl font-bold sm:text-4xl ${light ? "text-white" : "text-ink"}`}>{title}</h2>
                {description && (
                    <p className={`mt-3 ${light ? "text-white/75" : "text-muted-foreground"}`}>{description}</p>
                )}
            </div>
            {href && hrefLabel && (
                <Link href={href} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                    {hrefLabel} <ArrowRight className="size-4" />
                </Link>
            )}
        </div>
    );
}