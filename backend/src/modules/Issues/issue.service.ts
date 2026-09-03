import { IssueRepo } from "./issue.repo";
import { IssueListQuery } from "./issue.schema";

const issueRepo = new IssueRepo();

export class IssueService {
    async listIssues(input: IssueListQuery) {
        return await issueRepo.list(input);
    }
}
