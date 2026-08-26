import { Router } from "express";
import { customerController } from "./customer.controller";
import { requireAuth } from "../../middleware/auth.middleware";

export const customerRoutes = Router();

customerRoutes.get("/", requireAuth, (req, res, next) => {
    customerController.list(req, res).catch(next);
});
