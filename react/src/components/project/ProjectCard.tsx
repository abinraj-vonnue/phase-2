import { useNavigate } from "react-router";
import type { Project } from "../../types/project";
import { Badge } from "../ui/Badge";
import "./ProjectCard.css";

interface ProjectCardProps {
    project: Project;
    issueCount: number;
}

let i = 0;
export function ProjectCard({ project, issueCount }: ProjectCardProps) {
    const navigate = useNavigate();
    const handleClick = (id: string) => {
        navigate(`/projects/${id}`);
    };
    return (
        <article
            className="project-card"
            onClick={() => handleClick(project.id)}
        >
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
            <div className="extra">
                <p className="project-link">
                    <a href="">{`github.com/${project.name}`}</a>
                </p>
                <p className="total-issues">{project.issueCount}</p>
            </div>
            <div className="project-card__stats">
                <Badge variant={project.status}>{project.status}</Badge>
                <span>
                    <span className="issue-count">{issueCount}</span> issues
                </span>
            </div>
        </article>
    );
}
