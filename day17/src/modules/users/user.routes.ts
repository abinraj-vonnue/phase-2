import { Router } from "express";
import { userController } from "./user.controller";
import { requireAccess, requireAuth } from "../../middleware/auth.middleware";
export const userRoutes = Router();

userRoutes.get(
    "/",
    requireAuth,
    requireAccess({ accountTypes: ["USER"] }),
    (req, res, next) => {
        userController.list(req, res).catch(next);
    }
);
