import { PageHeader } from "@/components/dashboard/PageHeader";
import { BuyerOrders } from "@/components/dashboard/orders/BuyerOrders";

export const metadata = { title: "My Purchases | Bechedaw.com" };

export default function SellerPurchasesPage() {
    return (
        <>
            <PageHeader title="My Purchases" description="Items you bought from other sellers." />
            <BuyerOrders basePath="/dashboard/seller/purchases" />
        </>
    );
}