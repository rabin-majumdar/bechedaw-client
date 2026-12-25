import { PageHeader } from "@/components/dashboard/PageHeader";
import { AdminUsers } from "@/components/dashboard/admin/AdminUsers";

export const metadata = { title: "Manage Users | Bechedaw.com" };

export default function AdminUsersPage() {
    return (
        <>
            <PageHeader title="Manage Users" description="Search accounts, ban or unban users and promote buyers to sellers." />
            <AdminUsers />
        </>
    );
}