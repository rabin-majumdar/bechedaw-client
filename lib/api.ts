export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export class ApiError extends Error {
    constructor(public status: number, message: string) {
        super(message);
    }
}

export async function apiGet<T>(path: string, revalidate: number | false = 30): Promise<T> {
    const res = await fetch(
        `${API_URL}/api${path}`,
        revalidate === false ? { cache: "no-store" } : { next: { revalidate } }
    );
    if (!res.ok) throw new ApiError(res.status, `Request failed (${res.status})`);
    return res.json();
}