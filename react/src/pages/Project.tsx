import { useParams } from "react-router";
import type { Project } from "../types/project";
import { ProjectCard } from "../components/project/ProjectCard";
import { EmptyState } from "../components/ui/EmptyState";
import "./Project.css";
import type { Issue } from "../types/issue";
import { IssueCard } from "../components/issue/IssueCard";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
interface ProjectPageProps {
    projects: Project[];
    issues: Issue[];
}

export function ProjectPage({ projects, issues }: ProjectPageProps) {
    useDocumentTitle("Projects  | FlowBase");
    const { projectId } = useParams();
    const project = projects.find((p) => p.id === projectId);
    const relatedIssues: Issue[] = issues.filter(
        (i) => i.projectId === projectId
    );

    return (
        <div className="project">
            {project !== undefined ? (
                <>
                    <h1>Project</h1>
                    <ProjectCard
                        issueCount={relatedIssues.length}
                        project={project}
                    />
                    <h2>Related Issues</h2>
                    <div className="related-issues">
                        {relatedIssues.map((i) => (
                            <IssueCard issue={i} key={i.id} />
                        ))}
                    </div>
                </>
            ) : (
                <EmptyState title="Project Not found" />
            )}
        </div>
    );
}
