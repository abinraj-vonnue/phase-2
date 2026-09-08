import { render, screen } from "@testing-library/react";
import { IssueModal } from "../../src/components/issue/IssueModal";
import type { Project } from "../../src/types/project";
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
        status: "planning",
        issueCount: 2,
    },
];

function renderIssueModal(isOpen = true) {
    const onCreateIssue = vi.fn();
    const setIsopen = vi.fn();
    render(
        <IssueModal
            isOpen={isOpen}
            setIsOpen={setIsopen}
            projects={projects}
            onCreateIssue={onCreateIssue}
        />
    );
    return {
        onCreateIssue,
        setIsopen,
    };
}

describe("Issue modal", () => {
    it("should not render when closed", () => {
        renderIssueModal(false);
        expect(
            screen.queryByRole("heading", { name: /create new issue/i })
        ).not.toBeInTheDocument();
    });
    it("should  render when closed", () => {
        renderIssueModal();
        expect(
            screen.queryByRole("heading", { name: /create new issue/i })
        ).toBeInTheDocument();
    });
    it("should validate required fields", async () => {
        const user = userEvent.setup();
        const { onCreateIssue } = renderIssueModal();
        const addButton = screen.getByRole("button", { name: /add issue/i });

        await user.click(addButton);

        expect(screen.getByText(/title is required/i)).toBeInTheDocument();
        expect(
            screen.getByText(/description is required/i)
        ).toBeInTheDocument();
        expect(screen.getByText(/select a project/i)).toBeInTheDocument();
        expect(screen.getByText(/due date is required/i)).toBeInTheDocument();
        expect(onCreateIssue).not.toHaveBeenCalled();
    });
    it("should create an issue ", async () => {
        const user = userEvent.setup();
        const { onCreateIssue, setIsopen } = renderIssueModal();
        const projectInput = screen.getByPlaceholderText(/search project/i);

        await user.type(screen.getByLabelText(/title/i), "Fix login bug");
        await user.type(
            screen.getByPlaceholderText(/description/i),
            "fix the login problem"
        );
        await user.type(screen.getByLabelText(/due on/i), "2026-09-10");

        await user.click(projectInput);
        const selectedProject = screen.getByRole("button", {
            name: "Project One",
        });

        expect(selectedProject).toBeInTheDocument();
        await user.click(selectedProject);

        await user.click(screen.getByRole("button", { name: /add issue/i }));

        expect(onCreateIssue).toHaveBeenCalledWith({
            projectId: "1",
            title: "Fix login bug",
            description: "fix the login problem",
            due_on: new Date("2026-09-10"),
            state: "open",
            priority: "medium",
            tags: [],
        });
        expect(setIsopen).toHaveBeenCalledWith(false);
    });
});
