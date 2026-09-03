import { prisma } from "../../db/prisma";
import { IssueListQuery } from "./issue.schema";

export class IssueRepo {
    async list(_filter: IssueListQuery) {
        return prisma.issue.findMany();
    }
}
