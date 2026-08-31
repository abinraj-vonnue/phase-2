import { useState } from "react";
import "./App.css";
import { IssueContainer } from "./components/issue/IssueContainer";
import { AppShell } from "./components/layout/AppShell";
import { ProjectGrid } from "./components/project/ProjectGrid";
import { issues as initialIssues } from "./data/issues";
import { projects as initialProjects } from "./data/projects";
import type { Issue } from "./types/issue";
import type { Project } from "./types/project";

function App() {
    const [issues, setIssues] = useState<Issue[]>(initialIssues);
    const [projects, setProjects] = useState<Project[]>(initialProjects);

    function handleAddIssue(issue: Issue) {
        setIssues((current) => [...current, issue]);
    }
    function handleAddProject(project: Project) {
        setProjects((current) => [...current, project]);
    }
    return (
        <AppShell>
            <ProjectGrid projects={projects} onAddProject={handleAddProject} />
            <IssueContainer
                issues={issues}
                projects={projects}
                onAddIssue={handleAddIssue}
            />
        </AppShell>
    );
}

export default App;
