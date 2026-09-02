import { IssueContainer } from "../components/issue/IssueContainer";
import { ProjectGrid } from "../components/project/ProjectGrid";
import type { Issue } from "../types/issue";
import type { Project } from "../types/project";

interface DashboardProps {
    projects: Project[];
    issues: Issue[];

    onAddIssue: (issue: Issue) => void;
}

export function Dashboard({ projects, issues, onAddIssue }: DashboardProps) {
    return (
        <>
            <ProjectGrid projects={projects} />
            <IssueContainer
                issues={issues}
                projects={projects}
                onAddIssue={onAddIssue}
            />
        </>
    );
}
