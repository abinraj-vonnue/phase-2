export interface Issue {
    id: string;
    projectId: string;
    title: string;
    description: string;
    issuer: string;
    opened_on: Date;
    closed_on?: Date;
    state: "open" | "closed";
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
