import { BuyerOrderDetails } from "@/components/dashboard/orders/BuyerOrderDetails";

export const metadata = { title: "Order Details | Bechedaw.com" };

export default async function UserOrderDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return <BuyerOrderDetails id={id} basePath="/dashboard/user/orders" />;
}