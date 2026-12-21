import { API_URL, ApiError } from "./api";

export async function authFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
    const tokenRes = await fetch("/api/auth/token");
    if (!tokenRes.ok) throw new ApiError(401, "Please log in again");
    const { token } = await tokenRes.json();

    const res = await fetch(`${API_URL}/api${path}`, {
        ...init,
        headers: {
            "Content-Type": "application/json",
            ...init.headers,
            Authorization: `Bearer ${token}`,
        },
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new ApiError(res.status, json.message || "Request failed");
    return json as T;
}