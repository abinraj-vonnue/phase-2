import { Router } from "express";
import { customerController } from "./customer.controller";
import { requireAccess, requireAuth } from "../../middleware/auth.middleware";
import { Role } from "../../../generated/prisma";

export const customerRoutes = Router();

customerRoutes.get(
    "/",
    requireAuth,
    requireAccess({ roles: [Role.ADMIN, Role.AGENT] }),
    (req, res, next) => {
        customerController.list(req, res).catch(next);
    }
);
