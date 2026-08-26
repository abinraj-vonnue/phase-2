import { Router } from "express";
import { validate } from "../../middleware/validation.middleware";
import { loginSchema, registerSchema } from "./auth.schemas";
import { authController } from "./auth.controller";
import { requireAuth } from "../../middleware/auth.middleware";

export const authRoutes = Router();

authRoutes.post(
    "/users/register",
    validate({ body: registerSchema }),
    (req, res, next) => {
        authController.registerUser(req, res).catch(next);
    }
);
authRoutes.post(
    "/customers/register",
    validate({ body: registerSchema }),
    (req, res, next) => {
        authController.registerCustomer(req, res).catch(next);
    }
);

authRoutes.post(
    "/users/login",
    validate({ body: loginSchema }),
    (req, res, next) => {
        authController.UserLogin(req, res).catch(next);
    }
);
authRoutes.post(
    "/customers/login",
    validate({ body: loginSchema }),
    (req, res, next) => {
        authController.CustomerLogin(req, res).catch(next);
    }
);
authRoutes.get("/me", requireAuth, (req, res, next) => {
    authController.me(req, res).catch(next);
});
