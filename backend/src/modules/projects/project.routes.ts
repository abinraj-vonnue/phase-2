import { Router } from "express";
import { projectController } from "./project.controller";

export const projectRouter = Router();

projectRouter.get("/", (req, res, next) => {
    projectController.getProjects(req, res).catch(next);
});

projectRouter.get("/:username", (req, res, next) => {
    projectController.getUsersProjects(req, res).catch(next);
});
