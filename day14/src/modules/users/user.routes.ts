import { Router } from "express";
import { userController } from "./user.controller";

export const userRoutes = Router();

userRoutes.get("/", (req, res, next) => {
    userController.list(req, res).catch(next);
});
