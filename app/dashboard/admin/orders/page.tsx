import { PageHeader } from "@/components/dashboard/PageHeader";
import { AdminOrders } from "@/components/dashboard/admin/AdminOrders";

export const metadata = { title: "Manage Orders | Bechedaw.com" };

export default async function AdminOrdersPage({
    searchParams,
}: {
    searchParams: Promise<{ refundRequested?: string }>;
}) {
    const { refundRequested } = await searchParams;
    return (
        <>
            <PageHeader title="Manage Orders" description="Track every order on the platform and handle refund requests." />
            <AdminOrders initialRefund={refundRequested === "true"} />
        </>
    );
}