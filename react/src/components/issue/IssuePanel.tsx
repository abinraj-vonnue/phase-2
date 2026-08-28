import type { Issue } from "../../types/issue";
import "./IssuePanel.css";
interface IssuePanelProps {
    issues: Issue[];
}
export function IssuePanel({ issues }: IssuePanelProps) {
    const open = issues.filter((issue) => issue.state === "open").length;
    const closed = issues.length - open;
    return (
        <div className="issue-panel">
            <div className="issue-state">
                <button id="issue-open">
                    Open : <span>{open}</span>
                </button>
                <button id="issue-close">
                    Closed : <span>{closed}</span>
                </button>
            </div>
        </div>
    );
}
