export type ProjectStatus = "planning" | "active" | "completed" | "archived";

export interface Project {
    id: string;
    name: string;
    description: string;
    status: ProjectStatus;
    issueCount: number;
}
