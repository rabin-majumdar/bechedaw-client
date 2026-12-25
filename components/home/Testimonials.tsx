import { Quote, Star } from "lucide-react";
import { apiGet } from "@/lib/api";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

interface PublicReview {
    _id: string;
    rating: number;
    comment: string;
    listingTitle: string;
    reviewer?: { name: string; image?: string };
}

export async function Testimonials() {
    const reviews = await apiGet<{ data: PublicReview[] }>("/reviews/public?limit=6", 60)
        .then((r) => r.data)
        .catch(() => []);
    if (reviews.length === 0) return null;

    return (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <SectionHeader
                eyebrow="Community voices"
                title="What our buyers say"
                description="Honest reviews from real orders on Bechedaw.com."
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {reviews.map((r, i) => (
                    <Reveal key={r._id} delay={i * 0.06} className="h-full">
                        <figure className="stitch flex h-full flex-col gap-4 rounded-xl bg-card p-6">
                            <Quote className="size-7 text-primary/40" aria-hidden="true" />
                            <div className="flex gap-0.5" aria-label={`${r.rating} out of 5 stars`}>
                                {[1, 2, 3, 4, 5].map((n) => (
                                    <Star key={n} className={`size-4 ${n <= r.rating ? "fill-primary text-primary" : "text-border"}`} />
                                ))}
                            </div>
                            <blockquote className="flex-1 text-sm text-ink">&ldquo;{r.comment}&rdquo;</blockquote>
                            <figcaption className="flex items-center gap-3 border-t border-border pt-4">
                                {r.reviewer?.image ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={r.reviewer.image} alt="" className="size-10 rounded-full border border-border object-cover" />
                                ) : (
                                    <span className="flex size-10 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">
                                        {(r.reviewer?.name ?? "?").charAt(0).toUpperCase()}
                                    </span>
                                )}
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold text-ink">{r.reviewer?.name ?? "Buyer"}</p>
                                    <p className="truncate text-xs text-muted-foreground">on {r.listingTitle}</p>
                                </div>
                            </figcaption>
                        </figure>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}