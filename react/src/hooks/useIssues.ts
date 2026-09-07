import { useCallback, useEffect, useState } from "react";
import type { CreateIssueInput, Issue, CreatedIssue } from "../types/issue";

export function useIssues() {
    const [issues, setIssues] = useState<Issue[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
    const fetchIssues = useCallback(
        async (signal?: AbortSignal) => {
            try {
                setLoading(true);
                setError("");
                const response = await fetch(`${BACKEND_URL}/api/issues`, {
                    signal,
                });
                if (!response.ok) {
                    throw new Error("Failed to fetch issues");
                }
                const { data } = await response.json();
                setIssues(data);
            } catch (e) {
                if (e instanceof DOMException && e.name === "AbortError")
                    return;
                if (e instanceof Error) setError(e.message);
            } finally {
                if (!signal?.aborted) setLoading(false);
            }
        },
        [BACKEND_URL]
    );

    const createIssue = async (issue: CreateIssueInput) => {
        try {
            const token = localStorage.getItem("token");
            const response = await fetch(`${BACKEND_URL}/api/issues`, {
                method: "POST",
                headers: {
                    "content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(issue),
            });
            if (!response.ok) throw new Error("failed to create issue");

            const { data }: CreatedIssue = await response.json();
            addIssue(data);
            return data;
        } catch (e) {
            if (e instanceof Error) {
                setError(e.message);
            }
            throw e;
        }
    };

    useEffect(() => {
        const controller = new AbortController();
        (async () => {
            fetchIssues(controller.signal);
        })();
        return () => {
            controller.abort();
        };
    }, [fetchIssues]);

    const addIssue = useCallback((issue: Issue) => {
        setIssues((current) => [...current, issue]);
    }, []);
    return {
        issues,
        loading,
        error,
        refetch: fetchIssues,
        addIssue,
        createIssue,
    };
}
