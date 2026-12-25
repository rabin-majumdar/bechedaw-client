import { PageHeader } from "@/components/dashboard/PageHeader";
import { AdminOverview } from "@/components/dashboard/admin/AdminOverview";

export const metadata = { title: "Admin Dashboard | Bechedaw.com" };

export default function AdminDashboardPage() {
    return (
        <>
            <PageHeader title="Overview" description="Platform-wide statistics and items that need your attention." />
            <AdminOverview />
        </>
    );
}