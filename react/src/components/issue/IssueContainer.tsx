import { useState } from "react";
import type { Issue } from "../../types/issue";
import { EmptyState } from "../ui/EmptyState";
import { IssueCard } from "./IssueCard";
import "./IssueContainer.css";
import { IssuePanel } from "./IssuePanel";
import { SearchBar } from "../search/Searchbar";
interface IssueContainerProps {
    issues: Issue[];
}
export function IssueContainer({ issues }: IssueContainerProps) {
    const [query, setQuery] = useState("");
    const filteredIssues = issues.filter((issue) => {
        const searchableText = [
            issue.title,
            issue.description,
            issue.issuer,
            issue.priority,
            issue.state,
        ]
            .join(" ")
            .toLowerCase();
        return searchableText.includes(query.toLowerCase());
    });

    return (
        <section className="issue-section">
            <h2>Issues</h2>
            <SearchBar
                query={query}
                setQuery={setQuery}
                placeholder="search issues..."
            />
            <div className="issue-container">
                <IssuePanel issues={issues} />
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
