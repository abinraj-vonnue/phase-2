import { Request, Response } from "express";
import { IssueService } from "./issue.service";
import { IssueListSchema } from "./issue.schema";

const issueService = new IssueService();

export class IssueController {
    async getIssues(req: Request, res: Response) {
        const query = IssueListSchema.parse(req.params);
        const issues = await issueService.listIssues(query);
        res.status(200).json({ data: issues });
    }
}

export const issueController = new IssueController();
