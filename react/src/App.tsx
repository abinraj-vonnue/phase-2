import { useState } from "react";
import "./App.css";
import { IssueContainer } from "./components/issue/IssueContainer";
import { AppShell } from "./components/layout/AppShell";
import { ProjectGrid } from "./components/project/ProjectGrid";
import { issues as initialIssues } from "./data/issues";
import { projects as initialProjects } from "./data/projects";
import { profile as initialProfile } from "./data/profile";
import type { Issue } from "./types/issue";
import type { Project } from "./types/project";
import { Routes, Route } from "react-router";
import { Dashboard } from "./pages/Dashboard";
import { ProjectPage } from "./pages/Project";
import type { Profile } from "./types/profile";
import { Profile as ProfilePage } from "./pages/Profile";
import { Login } from "./pages/Login";
import { Header } from "./components/layout/Header";

function App() {
    const [issues, setIssues] = useState<Issue[]>(initialIssues);
    const [projects, setProjects] = useState<Project[]>(initialProjects);
    const [profile, setProfile] = useState<Profile>(initialProfile);

    void setProjects;
    void setProfile;

    function handleAddIssue(issue: Issue) {
        setIssues((current) => [...current, issue]);
    }

    return (
        <Routes>
            <Route element={<AppShell />}>
                <Route
                    path="/"
                    element={
                        <Dashboard
                            projects={projects}
                            issues={issues}
                            onAddIssue={handleAddIssue}
                        />
                    }
                />
                <Route path="/projects">
                    <Route
                        index
                        element={<ProjectGrid projects={projects} />}
                    />
                    <Route
                        path=":projectId"
                        element={
                            <ProjectPage issues={issues} projects={projects} />
                        }
                    />
                </Route>
                <Route
                    path="/issues"
                    element={
                        <IssueContainer
                            projects={projects}
                            issues={issues}
                            onAddIssue={handleAddIssue}
                        />
                    }
                />
                <Route
                    path="/profile"
                    element={<ProfilePage profile={profile} />}
                />
            </Route>
            <Route
                path="/login"
                element={
                    <div>
                        <Header title="Login" />
                        <Login />
                    </div>
                }
            />
        </Routes>
    );
}

export default App;
