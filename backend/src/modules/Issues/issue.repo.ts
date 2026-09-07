import { prisma } from "../../db/prisma";
import { IssueCreateQuery, IssueListQuery } from "./issue.schema";

export class IssueRepo {
    async list(_filter: IssueListQuery) {
        return prisma.issue.findMany();
    }
    async create(issue: IssueCreateQuery, createdById: string) {
        return prisma.issue.create({
            data: {
                ...issue,
                createdById,
            },
        });
    }
}
