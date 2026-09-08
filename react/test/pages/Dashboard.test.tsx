import { http, HttpResponse } from "msw";
import { server } from "../mocks/server";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { Dashboard } from "../../src/pages/Dashboard";
import userEvent from "@testing-library/user-event";
import type { Project } from "../../src/types/project";
import type { Issue } from "../../src/types/issue";

function renderDashboard({
    projects = [],
    issues = [],
    error = "Failed to fetch projects",
}: {
    projects?: Project[];
    issues?: Issue[];
    error?: string;
} = {}) {
    const fetchProject = vi.fn();
    const fetchIssues = vi.fn();
    const onCreateIssue = vi.fn();

    render(
        <MemoryRouter>
            <Dashboard
                projects={projects}
                issues={issues}
                error={error}
                fetchProject={fetchProject}
                fetchIssues={fetchIssues}
                onCreateIssue={onCreateIssue}
                loading={false}
            />
        </MemoryRouter>
    );
    return {
        fetchProject,
        fetchIssues,
        onCreateIssue,
    };
}

describe("fetching projects", () => {
    it("should show an error when fetching project fails", async () => {
        server.use(
            http.get(`${import.meta.env.VITE_BACKEND_URL}/api/projects`, () => {
                return HttpResponse.json(
                    { message: "Failed to fetch projects" },
                    { status: 500 }
                );
            })
        );
        renderDashboard({ error: "Failed to fetch projects" });

        expect(await screen.findByText(/failed to fetch projects/i));

        expect(
            screen.getByRole("button", { name: /retry/i })
        ).toBeInTheDocument();
    });
    it("should retry fetching", async () => {
        const user = userEvent.setup();
        const { fetchProject, fetchIssues } = renderDashboard();

        await user.click(screen.getByRole("button", { name: /retry/i }));
        expect(fetchProject).toHaveBeenCalledTimes(1);
        expect(fetchIssues).toHaveBeenCalledTimes(1);
    });
});
