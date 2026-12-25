import { PageHeader } from "@/components/dashboard/PageHeader";
import { AdminListings } from "@/components/dashboard/admin/AdminListings";

export const metadata = { title: "Manage Listings | Bechedaw.com" };

export default async function AdminListingsPage({
    searchParams,
}: {
    searchParams: Promise<{ status?: string }>;
}) {
    const { status } = await searchParams;
    const valid = ["pending", "approved", "rejected", "sold"];
    return (
        <>
            <PageHeader title="Manage Listings" description="Approve or reject new listings, feature the best ones and remove inappropriate items." />
            <AdminListings initialStatus={status && valid.includes(status) ? status : ""} />
        </>
    );
}