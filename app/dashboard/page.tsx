import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

export default async function DashboardIndex() {
    const session = await getSession();
    if (!session) redirect("/login");
    const role = session.user.role as string;
    redirect(role === "admin" ? "/dashboard/admin" : role === "seller" ? "/dashboard/seller" : "/dashboard/user");
}