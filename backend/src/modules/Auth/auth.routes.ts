import { Router } from "express";
import { authController } from "./auth.controller";
import { requireAuth } from "../../middleware/auth";

export const AuthRouter = Router();

AuthRouter.post("/login", (req, res, next) => {
    authController.login(req, res).catch(next);
});

AuthRouter.get("/me", requireAuth, (req, res, next) => {
    authController.me(req, res).catch(next);
});
