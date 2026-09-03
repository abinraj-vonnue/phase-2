import { useCallback, useEffect, useState } from "react";
import "./App.css";
import { IssueContainer } from "./components/issue/IssueContainer";
import { AppShell } from "./components/layout/AppShell";
import { ProjectGrid } from "./components/project/ProjectGrid";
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

interface ProjectResponse {
    data: Project[];
}
function App() {
    const [issues, setIssues] = useState<Issue[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);
    const [profile, setProfile] = useState<Profile>(initialProfile);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState("");
    const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
    const fetchProjects = useCallback(async () => {
        try {
            setIsLoading(true);
            setError("");
            const response = await fetch(`${BACKEND_URL}/api/projects`, {});
            const { data } = (await response.json()) as ProjectResponse;
            setProjects(data);
        } catch (e) {
            if (e instanceof Error) setError(e.message);
        } finally {
            setIsLoading(false);
        }
    }, [BACKEND_URL]);
    const fetchIssues = useCallback(async () => {
        try {
            setIsLoading(true);
            setError("");
            const response = await fetch(`${BACKEND_URL}/api/issues`);
            const { data } = await response.json();
            setIssues(data);
        } catch (e) {
            if (e instanceof Error) setError(e.message);
        } finally {
            setIsLoading(false);
        }
    }, [BACKEND_URL]);
    useEffect(() => {
        const loadData = async () => {
            try {
                setIsLoading(true);
                setError("");
                await Promise.all([fetchProjects(), fetchIssues()]);
            } catch (e) {
                if (e instanceof Error) setError(e.message);
            } finally {
                setIsLoading(false);
            }
        };
        loadData();
    }, [fetchIssues, fetchProjects]);

    // void setProjects;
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
                            loading={isLoading}
                            projects={projects}
                            issues={issues}
                            error={error}
                            onAddIssue={handleAddIssue}
                            fetchProject={fetchProjects}
                            fetchIssues={fetchIssues}
                        />
                    }
                />
                <Route path="/projects">
                    <Route
                        index
                        element={
                            <ProjectGrid
                                loading={isLoading}
                                projects={projects}
                            />
                        }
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
