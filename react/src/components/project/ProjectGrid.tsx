import type { Project } from "../../types/project";
import { EmptyState } from "../ui/EmptyState";
import { ProjectCard } from "./ProjectCard";
import "./ProjectGrid.css";

interface ProjectGridProps {
    projects: Project[];
}
export function ProjectGrid({ projects }: ProjectGridProps) {
    return (
        <section className="project-section">
            <h2>Projects</h2>
            <div className="project-grid">
                {projects.length > 0 ? (
                    projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))
                ) : (
                    <EmptyState title="No projects found" />
                )}
            </div>
        </section>
    );
}
