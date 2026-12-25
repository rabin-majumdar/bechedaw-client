"use client";

import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useWishlist } from "@/lib/wishlist";
import { btnOutline } from "@/lib/styles";

export function WishlistButton({
    listingId,
    variant = "icon",
}: {
    listingId: string;
    variant?: "icon" | "full";
}) {
    const router = useRouter();
    const { userId, role, ids, toggle } = useWishlist();
    if (role === "admin") return null;
    const saved = ids.has(listingId);

    async function onClick() {
        if (!userId) {
            toast.info("Please log in to save listings");
            router.push("/login");
            return;
        }
        try {
            const nowSaved = await toggle(listingId);
            toast.success(nowSaved ? "Saved to wishlist" : "Removed from wishlist");
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Could not update wishlist");
        }
    }

    if (variant === "full") {
        return (
            <button type="button" onClick={onClick} aria-pressed={saved} className={`${btnOutline} h-11 w-full`}>
                <Heart className={`size-5 ${saved ? "fill-primary text-primary" : ""}`} />
                {saved ? "Saved to wishlist" : "Save to wishlist"}
            </button>
        );
    }

    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={saved}
            aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
            className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-card/95 shadow transition hover:scale-110"
        >
            <Heart className={`size-5 ${saved ? "fill-primary text-primary" : "text-ink"}`} />
        </button>
    );
}