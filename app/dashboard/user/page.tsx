import { PageHeader } from "@/components/dashboard/PageHeader";
import { UserOverview } from "@/components/dashboard/user/UserOverview";

export const metadata = { title: "Dashboard | Bechedaw.com" };

export default function UserDashboardPage() {
    return (
        <>
            <PageHeader title="Overview" description="A summary of your orders, spending and reviews." />
            <UserOverview />
        </>
    );
}