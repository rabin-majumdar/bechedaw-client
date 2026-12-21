export type SearchParams = Record<string, string | string[] | undefined>;

export const LISTING_FILTER_KEYS = [
    "search", "category", "minPrice", "maxPrice", "condition", "location", "sort", "page",
] as const;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export function pickParams(sp: SearchParams, keys: readonly string[] = LISTING_FILTER_KEYS) {
    const out: Record<string, string> = {};
    for (const k of keys) {
        const v = first(sp[k])?.trim();
        if (v) out[k] = v;
    }
    return out;
}

export function buildQuery(
    params: Record<string, string | undefined>,
    overrides: Record<string, string | undefined> = {}
) {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...params, ...overrides })) {
        if (v) p.set(k, v);
    }
    return p.toString();
}