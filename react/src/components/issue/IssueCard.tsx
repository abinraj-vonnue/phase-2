import type { Issue } from "../../types/issue";
import { Badge } from "../ui/Badge";
import { IssueCloseIcon } from "../ui/IssueCloseIcon";
import { IssueOpenIcon } from "../ui/IssueOpenIcon";
import "./IssueCard.css";
interface IssueCardProps {
    issue: Issue;
}
export function IssueCard({ issue }: IssueCardProps) {
    const isOverdue = issue.state === "open" && issue.due_on < new Date();
    return (
        <article className="issue-card">
            <div className={`issue-state issue-state__${issue.state}`}>
                {issue.state === "open" ? (
                    <IssueOpenIcon />
                ) : (
                    <IssueCloseIcon />
                )}
            </div>
            <div className="issue-main">
                <div className="issue-head">
                    <h2>{issue.title}</h2>
                    <p>{issue.description}</p>
                </div>
                <div className={`issue-tags`}>
                    {issue.tags?.map((tag, index) => (
                        <Badge key={`tag-${index}`} variant={`${tag}`}>
                            {`${tag} `}
                        </Badge>
                    ))}
                    <Badge key={issue.priority} variant={issue.priority}>
                        {`priority : `}
                        {issue.priority}
                    </Badge>
                </div>
                <div className="issue-tail">
                    <span key={issue.id} className="issue-id">
                        {`#${issue.id}`}
                    </span>
                    <a className="issuer" href="">
                        {issue.issuer}
                    </a>
                    <span className="openedOn">
                        {`opened on: ` +
                            new Date(issue.opened_on).toLocaleDateString(
                                "en-IN",
                                {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                }
                            )}
                    </span>
                </div>
            </div>
            {isOverdue && (
                <span className="issue-overdue">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                    >
                        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                        <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0M7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0z" />
                    </svg>{" "}
                    Overdue
                </span>
            )}
        </article>
    );
}
