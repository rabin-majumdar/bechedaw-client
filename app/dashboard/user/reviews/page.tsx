import { PageHeader } from "@/components/dashboard/PageHeader";
import { MyReviews } from "@/components/dashboard/user/MyReviews";

export const metadata = { title: "My Reviews | Bechedaw.com" };

export default function UserReviewsPage() {
    return (
        <>
            <PageHeader title="My Reviews" description="Reviews you have written for delivered orders." />
            <MyReviews />
        </>
    );
}