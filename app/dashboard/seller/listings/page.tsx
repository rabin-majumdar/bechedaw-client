import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { MyListings } from "@/components/dashboard/seller/MyListings";
import { btnPrimary } from "@/lib/styles";

export const metadata = { title: "My Listings | Bechedaw.com" };

export default function SellerListingsPage() {
    return (
        <>
            <PageHeader
                title="My Listings"
                description="Manage the items you are selling."
                action={
                    <Link href="/dashboard/seller/listings/create" className={btnPrimary}>
                        <Plus className="size-4" /> Create listing
                    </Link>
                }
            />
            <MyListings />
        </>
    );
}