import { IssueContainer } from "../components/issue/IssueContainer";
import { ProjectGrid } from "../components/project/ProjectGrid";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import type { CreateIssueInput, Issue } from "../types/issue";
import type { Project } from "../types/project";
import "./Dashboard.css";
interface DashboardProps {
    projects: Project[];
    issues: Issue[];
    loading: boolean;
    error: string;
    fetchProject: () => void;
    fetchIssues: () => void;

    onCreateIssue: (issue: CreateIssueInput) => void;
}

export function Dashboard({
    projects,
    issues,
    onCreateIssue,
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
            <ProjectGrid
                loading={loading}
                projects={projects}
                issues={issues}
            />
            <IssueContainer
                issues={issues}
                projects={projects}
                onCreateIssue={onCreateIssue}
            />
        </>
    );
}
