import { Router } from "express";
import { issueController } from "./issue.controller";

export const IssueRouter = Router();

IssueRouter.get("/", (req, res, next) => {
    issueController.getIssues(req, res).catch(next);
});
