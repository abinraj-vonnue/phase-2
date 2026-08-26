import { Router } from "express";
import { userController } from "./user.controller";
import { requireAuth } from "../../middleware/auth.middleware";

export const userRoutes = Router();

userRoutes.get("/", requireAuth, (req, res, next) => {
    userController.list(req, res).catch(next);
});
