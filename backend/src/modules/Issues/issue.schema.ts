import z from "zod";
import { IssuePriority, IssueState } from "../../../generated/prisma/enums";

export const IssueListSchema = z.object({
    projectId: z.string().optional(),
    state: z.nativeEnum(IssueState).optional(),
    priority: z.nativeEnum(IssuePriority).optional(),
    tag: z.string().optional(),
});

export type IssueListQuery = z.infer<typeof IssueListSchema>;
