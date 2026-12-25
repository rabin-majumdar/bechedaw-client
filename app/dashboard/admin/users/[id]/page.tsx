import { AdminUserDetails } from "@/components/dashboard/admin/AdminUserDetails";

export const metadata = { title: "User Details | Bechedaw.com" };

export default async function AdminUserDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return <AdminUserDetails id={id} />;
}