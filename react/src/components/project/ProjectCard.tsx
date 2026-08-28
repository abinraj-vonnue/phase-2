import type { Project } from "../../types/project";
import { Badge } from "../ui/Badge";
import "./ProjectCard.css";

interface ProjectCardProps {
    project: Project;
}

let i = 0;
export function ProjectCard({ project }: ProjectCardProps) {
    return (
        <article className="project-card">
            <div className="project-main">
                <div className="project-header">
                    <h2>{project.name}</h2>
                    <p>{project.description}</p>
                </div>
                <img
                    src={`https://picsum.photos/500/500?random=${++i}`}
                    alt=""
                />
            </div>
            <div className="project-card__stats">
                <Badge variant={project.status}>{project.status}</Badge>
                <span>
                    <span className="issue-count">{project.issueCount}</span>{" "}
                    issues
                </span>
            </div>
        </article>
    );
}
