import { ProjectRepo } from "./project.repo";
import { ListProjectQuery } from "./project.schema";

const projectRepo = new ProjectRepo();

export class ProjectService {
    async getProjects(input: ListProjectQuery) {
        return projectRepo.list(input);
    }
    async getUsersProjects(username: string) {
        return projectRepo.listWithUser(username);
    }
}
