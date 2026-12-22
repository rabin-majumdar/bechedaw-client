import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { SellerStatusPage } from "@/components/dashboard/seller/SellerStatusPage";
import { getSession } from "@/lib/session";

export default async function SellerDashboardLayout({ children }: { children: React.ReactNode }) {
    const session = await getSession();
    if (!session) redirect("/login");

    const user = session.user;
    if ((user.role as string) !== "seller") redirect("/unauthorized");

    const status = (user as unknown as { sellerStatus?: string | null }).sellerStatus ?? "pending";
    if (status !== "approved") return <SellerStatusPage status={status} name={user.name} />;

    return (
        <DashboardShell role="seller" user={{ name: user.name, email: user.email, image: user.image }}>
            {children}
        </DashboardShell>
    );
}