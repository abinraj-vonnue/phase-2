import { useCallback, useEffect, useState } from "react";
import type { Project } from "../types/project";

interface ProjectResponse {
    data: Project[];
}

export function useProjects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState("");

    const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

    const fetchProjects = useCallback(
        async (signal?: AbortSignal) => {
            try {
                setLoading(true);
                setError("");
                const response = await fetch(`${BACKEND_URL}/api/projects`, {
                    signal,
                });
                if (!response.ok) {
                    throw new Error("Failed to fetch projects");
                }
                const { data } = (await response.json()) as ProjectResponse;
                setProjects(data);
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

    useEffect(() => {
        const controller = new AbortController();
        (async () => {
            fetchProjects(controller.signal);
        })();
        return () => {
            controller.abort();
        };
    }, [fetchProjects]);
    return {
        projects,
        loading,
        error,
        refetch: fetchProjects,
    };
}
