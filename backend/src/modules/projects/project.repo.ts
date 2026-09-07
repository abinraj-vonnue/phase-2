import { Prisma } from "../../../generated/prisma/client";
import { prisma } from "../../db/prisma";
import { ListProjectQuery } from "./project.schema";

export class ProjectRepo {
    async list(filters: ListProjectQuery) {
        const where: Prisma.ProjectWhereInput = {
            ...(filters.status ? { status: filters.status } : {}),
            ...(filters.name ? { name: filters.name } : {}),
        };
        const projects = await prisma.project.findMany({ where });
        return projects;
    }
    async listWithUser(username: string) {
        const projects = await prisma.project.findMany({
            where: {
                user: {
                    username: username,
                },
            },
        });
    }
}
const repo = new ProjectRepo();
