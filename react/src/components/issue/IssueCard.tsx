import type { Issue } from "../../types/issue";
import { Badge } from "../ui/Badge";
import { IssueCloseIcon } from "../ui/IssueCloseIcon";
import { IssueOpenIcon } from "../ui/IssueOpenIcon";
import "./IssueCard.css";
interface IssueCardProps {
    issue: Issue;
}
export function IssueCard({ issue }: IssueCardProps) {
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
                    {issue.tags?.map((tag) => (
                        <Badge
                            key={`${tag.type}-${tag.value}`}
                            variant={tag.type}
                        >
                            {`${tag.type}: ${tag.value} `}
                        </Badge>
                    ))}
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
                            issue.opened_on.toLocaleDateString("en-IN", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                            })}
                    </span>
                </div>
            </div>
        </article>
    );
}
