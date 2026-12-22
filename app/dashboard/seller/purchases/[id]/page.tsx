import { BuyerOrderDetails } from "@/components/dashboard/orders/BuyerOrderDetails";

export const metadata = { title: "Purchase Details | Bechedaw.com" };

export default async function SellerPurchaseDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return <BuyerOrderDetails id={id} basePath="/dashboard/seller/purchases" />;
}