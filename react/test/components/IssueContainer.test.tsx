import { MemoryRouter } from "react-router";
import { IssueContainer } from "../../src/components/issue/IssueContainer";
import type { Project } from "../../src/types/project";
import { render, screen, waitFor } from "@testing-library/react";
import type { Issue } from "../../src/types/issue";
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

export const issues: Issue[] = [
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

function renderIssues({
    issueArray = issues,
    projectArray = projects,
}: { issueArray?: Issue[]; projectArray?: Project[] } = {}) {
    render(
        <MemoryRouter>
            <IssueContainer
                issues={issueArray}
                projects={projectArray}
                onCreateIssue={vi.fn()}
            />
        </MemoryRouter>
    );
}

describe("IssueContainer", () => {
    it("should render issues successfully", () => {
        renderIssues();

        issues.forEach((i) => {
            expect(screen.getByText(i.title)).toBeInTheDocument();
        });
    });
    it("should filter issues by search", async () => {
        const user = userEvent.setup();
        renderIssues();

        await user.type(
            screen.getByPlaceholderText(/search issues/i),
            issues[0].title
        );

        await waitFor(() => {
            issues.forEach((i) => {
                if (i.title === issues[0].title) {
                    expect(
                        screen.getByRole("heading", { name: i.title })
                    ).toBeInTheDocument();
                } else {
                    expect(
                        screen.queryByRole("heading", { name: i.title })
                    ).not.toBeInTheDocument();
                }
            });
        });
    });
    it("should filter based on issue state", async () => {
        const user = userEvent.setup();
        renderIssues();

        await user.click(screen.getByRole("button", { name: /open/i }));
        await waitFor(() => {
            issues.forEach((i) => {
                if (i.state === "open") {
                    expect(
                        screen.getByRole("heading", { name: i.title })
                    ).toBeInTheDocument();
                } else {
                    expect(
                        screen.queryByRole("heading", { name: i.title })
                    ).not.toBeInTheDocument();
                }
            });
        });
    });
    it("should filter based on issue priority", async () => {
        const user = userEvent.setup();
        renderIssues();

        await user.click(screen.getByRole("button", { name: /high/i }));
        await waitFor(() => {
            issues.forEach((i) => {
                if (i.priority === "high") {
                    expect(
                        screen.getByRole("heading", { name: i.title })
                    ).toBeInTheDocument();
                } else {
                    expect(
                        screen.queryByRole("heading", { name: i.title })
                    ).not.toBeInTheDocument();
                }
            });
        });
    });
    it("should display empty state when no issue match the filter", async () => {
        const user = userEvent.setup();

        renderIssues();

        await user.type(
            screen.getByPlaceholderText(/search issues/i),
            "this doesnt exisist 123"
        );
        await waitFor(() => {
            issues.forEach((i) => {
                expect(
                    screen.queryByRole("heading", { name: i.title })
                ).not.toBeInTheDocument();
            });
            expect(screen.getByText(/no issues found/i)).toBeInTheDocument();
        });
    });
});

describe("IssueContainer sort issues", () => {
    it("sort issues by due date ascending (default)", () => {
        const expectedIssues = [...issues].sort(
            (a, b) =>
                new Date(a.due_on).getTime() - new Date(b.due_on).getTime()
        );
        renderIssues();

        const cards = screen.getAllByRole("article");

        const renderedTitles = cards.map(
            (card) => card.querySelector("h2")?.textContent
        );

        expect(renderedTitles).toEqual(
            expectedIssues.map((issue) => issue.title)
        );
    });
    it("sort issues by due date descending", async () => {
        const user = userEvent.setup();

        const expectedIssues = [...issues].sort(
            (a, b) =>
                new Date(b.due_on).getTime() - new Date(a.due_on).getTime()
        );
        renderIssues();

        await user.selectOptions(screen.getByRole("combobox"), "due-desc");

        await waitFor(() => {
            const cards = screen.getAllByRole("article");
            const renderedTitles = cards.map(
                (card) => card.querySelector("h2")?.textContent
            );
            expect(renderedTitles).toEqual(
                expectedIssues.map((issues) => issues.title)
            );
        });
    });
    it("sort issues by title ascending", async () => {
        const user = userEvent.setup();

        const expectedIssues = [...issues].sort((a, b) =>
            a.title.localeCompare(b.title)
        );
        renderIssues();

        await user.selectOptions(screen.getByRole("combobox"), "title-asc");

        await waitFor(() => {
            const cards = screen.getAllByRole("article");
            const renderedTitles = cards.map(
                (card) => card.querySelector("h2")?.textContent
            );
            expect(renderedTitles).toEqual(
                expectedIssues.map((issues) => issues.title)
            );
        });
    });
    it("sort issues by title descending", async () => {
        const user = userEvent.setup();

        const expectedIssues = [...issues].sort((a, b) =>
            b.title.localeCompare(a.title)
        );
        renderIssues();

        await user.selectOptions(screen.getByRole("combobox"), "title-desc");

        await waitFor(() => {
            const cards = screen.getAllByRole("article");
            const renderedTitles = cards.map(
                (card) => card.querySelector("h2")?.textContent
            );
            expect(renderedTitles).toEqual(
                expectedIssues.map((issues) => issues.title)
            );
        });
    });
});
