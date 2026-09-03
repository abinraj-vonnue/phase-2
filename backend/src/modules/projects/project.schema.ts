import z, { string } from "zod";
import { ProjectStatus } from "../../../generated/prisma/enums";

export const ListProjectSchema = z.object({
    status: z.nativeEnum(ProjectStatus).optional(),
    name: string().trim().optional(),
});

export type ListProjectQuery = z.infer<typeof ListProjectSchema>;
