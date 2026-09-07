import { useState } from "react";
import type { CreateIssueInput, Issue } from "../../types/issue";
import { EmptyState } from "../ui/EmptyState";
import { IssueCard } from "./IssueCard";
import "./IssueContainer.css";
import { IssuePanel } from "./IssuePanel";
import { AddButton } from "../ui/AddButton";
import { IssueModal } from "./IssueModal";
import type { Project } from "../../types/project";
import { useDebounce } from "../../hooks/useDebounce";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
interface IssueContainerProps {
    issues: Issue[];
    projects: Project[];
    onCreateIssue: (issue: CreateIssueInput) => void;
}
export function IssueContainer({
    issues,
    projects,
    onCreateIssue,
}: IssueContainerProps) {
    const [query, setQuery] = useState("");
    const debouncedQuery = useDebounce(query, 300);
    const [stateFilter, setStateFilter] = useState<Issue["state"][]>([]);
    const [priorityFilter, setPriorityFilter] = useState<Issue["priority"][]>(
        []
    );
    const [sortBy, setSortBy] = useState("due-asc");
    const [isOpen, setIsOpen] = useState(false);
    useDocumentTitle("Issues | FlowBase");

    const filteredIssues = issues
        .filter((issue) => {
            const searchableText = [
                issue.title,
                issue.description,
                issue.issuer,
                issue.priority,
                issue.state,
            ]
                .join(" ")
                .toLowerCase();
            const matchesSearch = searchableText.includes(
                debouncedQuery.toLowerCase()
            );
            const matchesState =
                stateFilter.length === 0 || stateFilter.includes(issue.state);
            const matchPriority =
                priorityFilter.length === 0 ||
                priorityFilter.includes(issue.priority);
            return matchesSearch && matchesState && matchPriority;
        })
        .sort((a, b) => {
            switch (sortBy) {
                case "due-asc":
                    return (
                        new Date(a.due_on).getTime() -
                        new Date(a.due_on).getTime()
                    );
                case "due-desc":
                    return (
                        new Date(b.due_on).getTime() -
                        new Date(a.due_on).getTime()
                    );
                case "title-asc":
                    return a.title.localeCompare(b.title);
                case "title-desc":
                    return b.title.localeCompare(a.title);

                default:
                    return 0;
            }
        });

    return (
        <section className="issue-section">
            <header className="issue-head">
                <h2>Issues</h2>
                <AddButton onClick={() => setIsOpen(true)}>
                    Add Issue +
                </AddButton>
            </header>
            <IssueModal
                isOpen={isOpen}
                setIsOpen={setIsOpen}
                projects={projects}
                onCreateIssue={onCreateIssue}
            />

            <div className="issue-container">
                <IssuePanel
                    issues={issues}
                    stateFilter={stateFilter}
                    priorityFilter={priorityFilter}
                    sortBy={sortBy}
                    query={query}
                    setSortBy={setSortBy}
                    setQuery={setQuery}
                    setStateFilter={setStateFilter}
                    setPriorityFilter={setPriorityFilter}
                />
                {filteredIssues.length > 0 ? (
                    filteredIssues.map((issue) => (
                        <IssueCard key={issue.id} issue={issue} />
                    ))
                ) : (
                    <EmptyState title="No issues found" />
                )}
            </div>
        </section>
    );
}
