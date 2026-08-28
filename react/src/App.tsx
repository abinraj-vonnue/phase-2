import "./App.css";
import { IssueContainer } from "./components/issue/IssueContainer";
import { AppShell } from "./components/layout/AppShell";
import { ProjectGrid } from "./components/project/ProjectGrid";
import { issues } from "./data/issues";
import { projects } from "./data/projects";

function App() {
    return (
        <AppShell>
            <ProjectGrid projects={projects} />
            <IssueContainer issues={issues} />
        </AppShell>
    );
}

export default App;
