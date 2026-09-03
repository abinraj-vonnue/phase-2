import { IssueContainer } from "../components/issue/IssueContainer";
import { ProjectGrid } from "../components/project/ProjectGrid";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import type { Issue } from "../types/issue";
import type { Project } from "../types/project";
import "./Dashboard.css";
interface DashboardProps {
    projects: Project[];
    issues: Issue[];
    loading: boolean;
    error: string;
    fetchProject: () => void;
    fetchIssues: () => void;

    onAddIssue: (issue: Issue) => void;
}

export function Dashboard({
    projects,
    issues,
    onAddIssue,
    fetchProject,
    fetchIssues,
    loading,
    error,
}: DashboardProps) {
    useDocumentTitle("Dashboard | FlowBase");
    if (error)
        return (
            <p className="error-msg">
                ERROR : {error}{" "}
                <button
                    className="retry"
                    onClick={async () => {
                        await fetchProject();
                        await fetchIssues();
                    }}
                >
                    Retry
                </button>
            </p>
        );
    if (loading) return <p>Loading.....</p>;
    return (
        <>
            <ProjectGrid loading={loading} projects={projects} />
            <IssueContainer
                issues={issues}
                projects={projects}
                onAddIssue={onAddIssue}
            />
        </>
    );
}
