import { useState } from "react";
import type { Project } from "../../types/project";
import { EmptyState } from "../ui/EmptyState";
import { ProjectCard } from "./ProjectCard";
import "./ProjectGrid.css";
import { SearchBar } from "../search/Searchbar";

interface ProjectGridProps {
    projects: Project[];
}
export function ProjectGrid({ projects }: ProjectGridProps) {
    const [query, setQuery] = useState("");
    const filteredProjects = projects.filter((project) => {
        return `${project.name} ${project.description} ${project.status}`
            .toLowerCase()
            .includes(query.toLowerCase());
    });

    return (
        <section className="project-section">
            <h2>Projects</h2>
            <SearchBar
                query={query}
                setQuery={setQuery}
                placeholder="search projects......"
            />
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
