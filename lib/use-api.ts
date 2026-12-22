"use client";

import { useCallback, useEffect, useState } from "react";
import { authFetch } from "./api-client";

export function useApi<T>(path: string | null) {
    const [tick, setTick] = useState(0);
    const [result, setResult] = useState<{ key: string; data?: T; error?: string } | null>(null);
    const key = path ? `${path}#${tick}` : null;

    useEffect(() => {
        if (!key || !path) return;
        let cancelled = false;
        authFetch<T>(path)
            .then((data) => {
                if (!cancelled) setResult({ key, data });
            })
            .catch((err: Error) => {
                if (!cancelled) setResult({ key, error: err.message });
            });
        return () => {
            cancelled = true;
        };
    }, [key, path]);

    const settled = result && result.key === key ? result : null;
    const reload = useCallback(() => setTick((t) => t + 1), []);

    return {
        data: settled?.data ?? null,
        error: settled?.error ?? null,
        loading: !!key && !settled,
        reload,
    };
}