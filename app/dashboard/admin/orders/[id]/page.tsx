import { AdminOrderDetails } from "@/components/dashboard/admin/AdminOrderDetails";

export const metadata = { title: "Order Details | Bechedaw.com" };

export default async function AdminOrderDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return <AdminOrderDetails id={id} />;
}