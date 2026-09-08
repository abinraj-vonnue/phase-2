import { render, screen } from "@testing-library/react";
import { issues } from "./IssueContainer.test";
import { MemoryRouter } from "react-router";
import { IssueCard } from "../../src/components/issue/IssueCard";
import type { Issue } from "../../src/types/issue";

function renderIssue(issue = issues[0]) {
    render(
        <MemoryRouter>
            <IssueCard issue={issue} />
        </MemoryRouter>
    );
}

describe("issueCard", () => {
    it("render issue details", () => {
        renderIssue();
        expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(
            issues[0].title
        );
        expect(screen.getByText(issues[0].description)).toBeInTheDocument();
    });
    it("should display overdue ", () => {
        const overdueIssue: Issue = {
            ...issues[0],
            due_on: new Date("2026-01-01"),
            state: "open",
        };
        renderIssue(overdueIssue);
        expect(screen.getByText(/overdue/i)).toBeInTheDocument();
    });
});
