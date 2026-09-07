import { Request, Response } from "express";
import { IssueService } from "./issue.service";
import { IssueCreateSchema, IssueListSchema } from "./issue.schema";
import { AuthenticatedRequest } from "../../types/auth";

const issueService = new IssueService();

export class IssueController {
    async getIssues(req: Request, res: Response) {
        const query = IssueListSchema.parse(req.params);
        const issues = await issueService.listIssues(query);
        res.status(200).json({ data: issues });
    }
    async createIssue(req: AuthenticatedRequest, res: Response) {
        const query = IssueCreateSchema.parse(req.body);
        const issue = await issueService.createIssue(query, req.user.userId);
        res.status(201).json({ data: issue });
    }
}

export const issueController = new IssueController();
