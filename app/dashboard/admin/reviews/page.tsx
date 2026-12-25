import { PageHeader } from "@/components/dashboard/PageHeader";
import { AdminReviews } from "@/components/dashboard/admin/AdminReviews";

export const metadata = { title: "Manage Reviews | Bechedaw.com" };

export default function AdminReviewsPage() {
    return (
        <>
            <PageHeader title="Manage Reviews" description="Moderate buyer reviews and remove abusive or fraudulent ones." />
            <AdminReviews />
        </>
    );
}