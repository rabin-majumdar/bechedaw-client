import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export const getSession = cache(async () => {
    const h = await headers();
    try {
        return await auth.api.getSession({ headers: h });
    } catch {
        await new Promise((r) => setTimeout(r, 300));
        return auth.api.getSession({ headers: h });
    }
});

export async function requireRole(role: "user" | "seller" | "admin") {
    const session = await getSession();
    if (!session) redirect("/login");
    if ((session.user.role as string) !== role) redirect("/unauthorized");
    return session.user;
}