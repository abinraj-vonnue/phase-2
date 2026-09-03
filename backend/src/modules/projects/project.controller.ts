import { ListProjectSchema } from "./project.schema";
import { ProjectService } from "./project.service";
import { Request, response, Response } from "express";

const projectService = new ProjectService();

export class ProjectController {
    async getProjects(req: Request, res: Response) {
        const projectQuery = ListProjectSchema.parse(req.query);
        const projects = await projectService.getProjects(projectQuery);
        res.status(200).json({ data: projects });
    }
}

export const projectController = new ProjectController();
