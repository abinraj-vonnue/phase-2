import { render, screen, waitFor } from "@testing-library/react";
import { ProjectGrid } from "../../src/components/project/ProjectGrid";
import type { Project } from "../../src/types/project";
import type { Issue } from "../../src/types/issue";
import { MemoryRouter } from "react-router";
import userEvent from "@testing-library/user-event";

const projects: Project[] = [
    {
        id: "1",
        name: "Project One",
        description: "First test project",
        status: "active",
        issueCount: 1,
    },
    {
        id: "2",
        name: "Project Two",
        description: "Second test project",
        status: "completed",
        issueCount: 2,
    },
];

const issues: Issue[] = [
    {
        id: "issue-1",
        projectId: "1",
        title: "Fix login bug",
        description: "Users cannot log in with valid credentials.",
        issuer: "user-1",
        opened_on: new Date("2026-09-01"),
        due_on: new Date("2026-09-10"),
        state: "open",
        priority: "high",
        tags: ["bug", "auth"],
    },
    {
        id: "issue-2",
        projectId: "2",
        title: "Update dashboard",
        description: "Improve the dashboard project cards.",
        issuer: "user-2",
        opened_on: new Date("2026-09-02"),
        due_on: new Date("2026-09-12"),
        state: "open",
        priority: "medium",
        tags: ["feature"],
    },
    {
        id: "issue-3",
        projectId: "2",
        title: "Fix navigation",
        description: "Project navigation is not working correctly.",
        issuer: "user-2",
        opened_on: new Date("2026-09-03"),
        due_on: new Date("2026-09-15"),
        state: "closed",
        priority: "low",
        tags: ["bug", "navigation"],
    },
];

function renderProjects({
    projectArray = projects,
    issueArray = issues,
    loading = false,
}: {
    projectArray?: Project[];
    issueArray?: Issue[];
    loading?: boolean;
} = {}) {
    return render(
        <MemoryRouter>
            {" "}
            <ProjectGrid
                projects={projectArray}
                issues={issueArray}
                loading={loading}
            />
        </MemoryRouter>
    );
}

describe("Project grid ", () => {
    it("should render projects successfully ", () => {
        renderProjects({});

        projects.forEach((p) => {
            expect(
                screen.getByRole("heading", { name: p.name })
            ).toBeInTheDocument();
        });
        expect(screen.getAllByRole("heading").length).toBe(projects.length + 1);
    });
    it("should display correct issue count for each project", () => {
        renderProjects({});

        projects.forEach((p) => {
            const card = screen
                .getByRole("heading", { name: p.name })
                .closest("article");

            expect(card).toBeInTheDocument();
            expect(card?.querySelector(".issue-count")).toHaveTextContent(
                issues.filter((i) => i.projectId === p.id).length.toString()
            );
        });
    });

    it("should render loading state", () => {
        renderProjects({ loading: true });

        expect(screen.getByText(/loading/i)).toBeInTheDocument();
    });

    it("should display empty state when no projects found", () => {
        renderProjects({ projectArray: [] });
        expect(screen.getByText(/no projects/i)).toBeInTheDocument();
    });
});

describe("ProjectGrid filters", () => {
    it("should filter projects by search query", async () => {
        const user = userEvent.setup();

        renderProjects();

        const searchInput = screen.getByPlaceholderText(/search projects/i);

        await user.type(searchInput, "Project One");

        await waitFor(() => {
            expect(
                screen.getByRole("heading", { name: "Project One" })
            ).toBeInTheDocument();
            expect(
                screen.queryByRole("heading", { name: "Project Two" })
            ).not.toBeInTheDocument();
        });

        user.clear(searchInput);
        await user.type(searchInput, "it doesnt exist");

        await waitFor(() => {
            projects.forEach((p) => {
                expect(
                    screen.queryByRole("heading", { name: p.name })
                ).not.toBeInTheDocument();
            });
            expect(screen.getByText(/no projects/i)).toBeInTheDocument();
        });
    });
    it("should filter projects based on status", async () => {
        const user = userEvent.setup();

        renderProjects();

        await user.click(screen.getByRole("button", { name: /active/i }));
        await waitFor(() => {
            projects.forEach((p) => {
                if (p.status === "active") {
                    expect(
                        screen.getByRole("heading", { name: p.name })
                    ).toBeInTheDocument();
                } else
                    expect(
                        screen.queryByRole("heading", { name: p.name })
                    ).not.toBeInTheDocument();
            });
        });
    });
    it("should reset status filter", async () => {
        const user = userEvent.setup();
        renderProjects();

        await user.click(screen.getByRole("button", { name: /active/i }));

        await waitFor(() => {
            projects.forEach((p) => {
                if (p.status !== "active") {
                    expect(
                        screen.queryByRole("heading", { name: p.name })
                    ).not.toBeInTheDocument();
                }
            });
        });

        await user.click(
            screen.getByRole("button", { name: /reset filters/i })
        );

        await waitFor(() => {
            projects.forEach((p) => {
                expect(
                    screen.queryByRole("heading", { name: p.name })
                ).toBeInTheDocument();
            });
        });
    });

    it("should filter projects by search and status together", async () => {
        const user = userEvent.setup();

        renderProjects();

        await user.type(
            screen.getByPlaceholderText(/search projects/i),
            "Project"
        );

        await user.click(screen.getByRole("button", { name: /active/i }));

        await waitFor(() => {
            projects.forEach((p) => {
                if (p.status !== "active") {
                    expect(
                        screen.queryByRole("heading", { name: p.name })
                    ).not.toBeInTheDocument();
                }
            });
        });
    });
});
