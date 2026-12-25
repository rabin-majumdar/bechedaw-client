import { PageHeader } from "@/components/dashboard/PageHeader";
import { AdminCategories } from "@/components/dashboard/admin/AdminCategories";

export const metadata = { title: "Manage Categories | Bechedaw.com" };

export default function AdminCategoriesPage() {
    return (
        <>
            <PageHeader title="Manage Categories" description="Create, edit and organize marketplace categories." />
            <AdminCategories />
        </>
    );
}