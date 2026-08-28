export type IssuePriority = "low" | "medium" | "high" | "urgent";

export interface Issue {
    id: string;
    projectId: string;
    title: string;
    description: string;
    issuer: string;
    opened_on: Date;
    due_on: Date;
    closed_on?: Date;
    state: "open" | "closed";
    priority: IssuePriority;
    tags?: Tag[];
}

export type Tag =
    | {
          type: "status";
          value: string;
      }
    | {
          type: "type";
          value: string;
      }
    | { type: "component"; value: string };
