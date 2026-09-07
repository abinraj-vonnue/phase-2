import z from "zod";
import { IssuePriority, IssueState } from "../../../generated/prisma/enums";

export const IssueListSchema = z.object({
    projectId: z.string().optional(),
    state: z.nativeEnum(IssueState).optional(),
    priority: z.nativeEnum(IssuePriority).optional(),
    tag: z.string().optional(),
});

export const IssueCreateSchema = z.object({
    projectId: z.string(),
    title: z.string(),
    description: z.string(),
    due_on: z.coerce.date(),
    state: z.nativeEnum(IssueState),
    priority: z.nativeEnum(IssuePriority),
    tags: z.array(z.string()),
});

export type IssueListQuery = z.infer<typeof IssueListSchema>;
export type IssueCreateQuery = z.infer<typeof IssueCreateSchema>;
