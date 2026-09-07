import { useState } from "react";
import "./App.css";
import { IssueContainer } from "./components/issue/IssueContainer";
import { AppShell } from "./components/layout/AppShell";
import { ProjectGrid } from "./components/project/ProjectGrid";
import { profile as initialProfile } from "./data/profile";
import { Routes, Route } from "react-router";
import { Dashboard } from "./pages/Dashboard";
import { ProjectPage } from "./pages/Project";
import { Profile as ProfilePage } from "./pages/Profile";
import { Login } from "./pages/Login";
import { Header } from "./components/layout/Header";
import { useProjects } from "./hooks/useProjects";
import { useIssues } from "./hooks/useIssues";
import type { Profile } from "./types/profile";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";

function App() {
    const {
        projects,
        loading: projectsLoading,
        error: projectsError,
        refetch: fetchProjects,
    } = useProjects();
    const {
        issues,
        loading: issuesLoading,
        error: issuesError,
        refetch: fetchIssues,
        createIssue,
    } = useIssues();
    const loading = projectsLoading || issuesLoading;
    const error = projectsError || issuesError;

    const [profile] = useState<Profile>(initialProfile);

    return (
        <Routes>
            <Route
                path="/login"
                element={
                    <div>
                        <Header title="Login" />
                        <Login />
                    </div>
                }
            />
            <Route element={<ProtectedRoute />}>
                <Route element={<AppShell />}>
                    <Route
                        path="/"
                        element={
                            <Dashboard
                                loading={loading}
                                projects={projects}
                                issues={issues}
                                error={error}
                                fetchProject={fetchProjects}
                                fetchIssues={fetchIssues}
                                onCreateIssue={createIssue}
                            />
                        }
                    />
                    <Route path="/projects">
                        <Route
                            index
                            element={
                                <ProjectGrid
                                    loading={projectsLoading}
                                    projects={projects}
                                    issues={issues}
                                />
                            }
                        />
                        <Route
                            path=":projectId"
                            element={
                                <ProjectPage
                                    issues={issues}
                                    projects={projects}
                                />
                            }
                        />
                    </Route>
                    <Route
                        path="/issues"
                        element={
                            <IssueContainer
                                projects={projects}
                                issues={issues}
                                onCreateIssue={createIssue}
                            />
                        }
                    />
                    <Route
                        path="/profile"
                        element={<ProfilePage profile={profile} />}
                    />
                </Route>
            </Route>
        </Routes>
    );
}

export default App;
