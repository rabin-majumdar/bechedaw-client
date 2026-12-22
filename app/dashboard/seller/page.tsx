import { PageHeader } from "@/components/dashboard/PageHeader";
import { SellerOverview } from "@/components/dashboard/seller/SellerOverview";

export const metadata = { title: "Seller Dashboard | Bechedaw.com" };

export default function SellerDashboardPage() {
    return (
        <>
            <PageHeader title="Overview" description="Your listings, orders and revenue at a glance." />
            <SellerOverview />
        </>
    );
}