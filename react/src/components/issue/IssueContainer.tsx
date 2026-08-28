import type { Issue } from "../../types/issue";
import { EmptyState } from "../ui/EmptyState";
import { IssueCard } from "./IssueCard";
import "./IssueContainer.css";
import { IssuePanel } from "./IssuePanel";
interface IssueContainerProps {
    issues: Issue[];
}
export function IssueContainer({ issues }: IssueContainerProps) {
    return (
        <section>
            <h2>Issues</h2>
            <div className="issue-container">
                <IssuePanel issues={issues} />
                {issues.length > 0 ? (
                    issues.map((issue) => (
                        <IssueCard key={issue.id} issue={issue} />
                    ))
                ) : (
                    <EmptyState title="No issues found" />
                )}
            </div>
        </section>
    );
}
