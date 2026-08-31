export interface Project {
    id: string;
    name: string;
    description: string;
    status: ProjectStatus;
    issueCount: number;
}
export const projectStatuses = [
    "planning",
    "active",
    "completed",
    "archived",
] as const;

export type ProjectStatus = (typeof projectStatuses)[number];
