export const issueStates = ["open", "closed"] as const;
export const issuePriority = ["low", "medium", "high", "urgent"] as const;
export const tagTypes = ["status", "type", "component"] as const;
export type TagType = (typeof tagTypes)[number];

export type IssueState = (typeof issueStates)[number];
export type IssuePriority = (typeof issuePriority)[number];
export interface Issue {
    id: string;
    projectId: string;
    title: string;
    description: string;
    issuer: string;
    opened_on: Date;
    due_on: Date;
    closed_on?: Date;
    state: IssueState;
    priority: IssuePriority;
    tags?: string[];
}

export interface Tag {
    type: TagType | string;
    value: string;
}

export interface CreateIssueInput {
    // createdBy: string;
    projectId: string;
    title: string;
    description: string;
    due_on: Date;
    state: IssueState;
    priority: IssuePriority;
    tags: string[];
}

export interface CreatedIssue {
    data: Issue;
}
