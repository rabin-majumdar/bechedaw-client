import { PageHeader } from "@/components/dashboard/PageHeader";
import { AdminSellers } from "@/components/dashboard/admin/AdminSellers";

export const metadata = { title: "Manage Sellers | Bechedaw.com" };

export default function AdminSellersPage() {
    return (
        <>
            <PageHeader title="Manage Sellers" description="Review applications, approve or suspend sellers and see their listings and sales." />
            <AdminSellers />
        </>
    );
}