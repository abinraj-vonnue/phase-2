import { Router } from "express";
import { customerController } from "./customer.controller";

export const customerRoutes = Router();

customerRoutes.get("/", (req, res, next) => {
    customerController.list(req, res).catch(next);
});
