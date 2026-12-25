"use client";

import { useEffect, useSyncExternalStore } from "react";
import { authFetch } from "./api-client";
import { authClient } from "./auth-client";

interface State {
    ids: ReadonlySet<string>;
    loaded: boolean;
}

const EMPTY: State = { ids: new Set(), loaded: false };
let state: State = EMPTY;
let loadedFor: string | null = null;
const listeners = new Set<() => void>();

function setState(next: State) {
    state = next;
    listeners.forEach((l) => l());
}
const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => {
        listeners.delete(l);
    };
};

export function useWishlist() {
    const { data, isPending } = authClient.useSession();
    const userId = data?.user?.id ?? null;
    const role = (data?.user?.role as string | undefined) ?? null;
    const snap = useSyncExternalStore(subscribe, () => state, () => EMPTY);

    useEffect(() => {
        if (isPending) return;
        if (!userId || role === "admin") {
            if (loadedFor !== null) {
                loadedFor = null;
                setState(EMPTY);
            }
            return;
        }
        if (loadedFor === userId) return;
        loadedFor = userId;
        authFetch<{ ids: string[] }>("/wishlist/ids")
            .then((r) => {
                if (loadedFor === userId) setState({ ids: new Set(r.ids), loaded: true });
            })
            .catch(() => {
                if (loadedFor === userId) loadedFor = null;
            });
    }, [userId, role, isPending]);

    async function toggle(listingId: string) {
        const had = state.ids.has(listingId);
        const next = new Set(state.ids);
        if (had) next.delete(listingId);
        else next.add(listingId);
        setState({ ids: next, loaded: true });
        try {
            await authFetch(`/wishlist/${listingId}`, { method: had ? "DELETE" : "POST" });
        } catch (err) {
            const back = new Set(state.ids);
            if (had) back.add(listingId);
            else back.delete(listingId);
            setState({ ids: back, loaded: true });
            throw err;
        }
        return !had;
    }

    return { userId, role, ids: snap.ids, loaded: snap.loaded, toggle };
}