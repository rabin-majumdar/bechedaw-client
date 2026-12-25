import { PageHeader } from "@/components/dashboard/PageHeader";
import { WishlistGrid } from "@/components/dashboard/WishlistGrid";

export const metadata = { title: "Wishlist | Bechedaw.com" };

export default function WishlistPage() {
    return (
        <>
            <PageHeader title="Wishlist" description="Listings you saved for later." />
            <WishlistGrid />
        </>
    );
}