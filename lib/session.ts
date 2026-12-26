import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const getSession = cache(async () => {
    const h = await headers();
    let lastError: unknown;
    for (const wait of [0, 400, 1200]) {
        if (wait) await sleep(wait);
        try {
            return await auth.api.getSession({ headers: h });
        } catch (err) {
            lastError = err;
        }
    }
    throw lastError;
});

export async function requireRole(role: "user" | "seller" | "admin") {
    const session = await getSession();
    if (!session) redirect("/login");
    if ((session.user.role as string) !== role) redirect("/unauthorized");
    return session.user;
}