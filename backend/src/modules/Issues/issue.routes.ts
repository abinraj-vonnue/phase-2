import { Router } from "express";
import { issueController } from "./issue.controller";
import { requireAuth } from "../../middleware/auth";
import { AuthenticatedRequest } from "../../types/auth";

export const IssueRouter = Router();

IssueRouter.get("/", (req, res, next) => {
    issueController.getIssues(req, res).catch(next);
});

IssueRouter.post("/", requireAuth, (req, res, next) => {
    issueController.createIssue(req as AuthenticatedRequest, res).catch(next);
});
