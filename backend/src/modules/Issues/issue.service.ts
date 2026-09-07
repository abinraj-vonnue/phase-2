import { IssueRepo } from "./issue.repo";
import { IssueCreateQuery, IssueListQuery } from "./issue.schema";

const issueRepo = new IssueRepo();

export class IssueService {
    async listIssues(input: IssueListQuery) {
        return await issueRepo.list(input);
    }
    async createIssue(issue: IssueCreateQuery, createdById: string) {
        return await issueRepo.create(issue, createdById);
    }
}
