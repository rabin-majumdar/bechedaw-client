import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export const getSession = cache(async () =>
    auth.api.getSession({ headers: await headers() })
);

export async function requireRole(role: "user" | "seller" | "admin") {
    const session = await getSession();
    if (!session) redirect("/login");
    if ((session.user.role as string) !== role) redirect("/unauthorized");
    return session.user;
}