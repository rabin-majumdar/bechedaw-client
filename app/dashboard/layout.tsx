import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
    const session = await getSession();
    if (!session) redirect("/login");
    if ((session.user as unknown as { isBanned?: boolean }).isBanned) redirect("/unauthorized");
    return <>{children}</>;
}