import { PageHeader } from "@/components/dashboard/PageHeader";
import { BecomeSellerPanel } from "@/components/seller/BecomeSellerPanel";

export const metadata = { title: "Become a Seller | Bechedaw.com" };

export default function UserBecomeSellerPage() {
    return (
        <>
            <PageHeader title="Become a Seller" description="Apply to sell your pre-owned items on Bechedaw.com." />
            <div className="max-w-2xl">
                <BecomeSellerPanel />
            </div>
        </>
    );
}