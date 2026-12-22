import { PageHeader } from "@/components/dashboard/PageHeader";
import { BuyerOrders } from "@/components/dashboard/orders/BuyerOrders";

export const metadata = { title: "My Orders | Bechedaw.com" };

export default function UserOrdersPage() {
    return (
        <>
            <PageHeader title="My Orders" description="Track your purchases and their payment status." />
            <BuyerOrders basePath="/dashboard/user/orders" />
        </>
    );
}