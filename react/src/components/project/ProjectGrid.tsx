import { useState } from "react";
import type { Project } from "../../types/project";
import { EmptyState } from "../ui/EmptyState";
import { ProjectCard } from "./ProjectCard";
import "./ProjectGrid.css";
import { SearchBar } from "../search/Searchbar";
import { ProjectFilter } from "./ProjectFilter";
import { useDebounce } from "../../hooks/useDebounce";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

interface ProjectGridProps {
    projects: Project[];
    loading: boolean;
    onAddProject?: (project: Project) => void;
}
export function ProjectGrid({ projects, loading }: ProjectGridProps) {
    const [query, setQuery] = useState("");
    const debouncedQuery = useDebounce(query, 300);
    const [statusFilter, setStatusFilter] = useState<Project["status"][]>([]);
    useDocumentTitle("Projects | FlowBase");
    const filteredProjects = projects.filter((project) => {
        const searchableText = [
            project.name,
            project.description,
            project.status,
        ]
            .join(" ")
            .toLowerCase();

        const matchesSearch = searchableText.includes(
            debouncedQuery.toLowerCase()
        );
        const matchesStatus =
            statusFilter.length == 0 || statusFilter.includes(project.status);
        return matchesSearch && matchesStatus;
    });
    if (loading) return <p>Loading.....</p>;

    return (
        <section className="project-section">
            <div className="project-head">
                <h2>Projects</h2>
                <SearchBar
                    query={query}
                    setQuery={setQuery}
                    placeholder="search projects......"
                />
                <ProjectFilter
                    statusFilter={statusFilter}
                    setStatusFilter={setStatusFilter}
                />
            </div>

            <div className="project-grid">
                {filteredProjects.length > 0 ? (
                    filteredProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))
                ) : (
                    <EmptyState title="No projects found" />
                )}
            </div>
        </section>
    );
}
