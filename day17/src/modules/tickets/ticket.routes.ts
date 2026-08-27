import { Router } from "express";
import { validate } from "../../middleware/validation.middleware";
import {
    assignTicketSchema,
    createTicketSchema,
    listTicketsQuerySchema,
    ticketIdParamSchema,
    updateTicketSchema,
} from "./ticket.schema";
import { ticketController } from "./ticket.controller";
import { requireAccess, requireAuth } from "../../middleware/auth.middleware";
import { Role } from "../../../generated/prisma";

export const ticketRoutes = Router();

ticketRoutes.get(
    "/",
    requireAuth,
    requireAccess({ accountTypes: ["USER"] }),
    validate({ query: listTicketsQuerySchema }),
    (req, res, next) => {
        ticketController.list(req, res).catch(next);
    }
);
ticketRoutes.get(
    "/:id",
    requireAuth,
    validate({ params: ticketIdParamSchema }),
    (req, res, next) => {
        ticketController.getById(req, res).catch(next);
    }
);

ticketRoutes.post(
    "/",
    requireAuth,
    requireAccess({ accountTypes: ["CUSTOMER", "USER"] }),
    validate({ body: createTicketSchema }),
    (req, res, next) => {
        ticketController.create(req, res).catch(next);
    }
);

ticketRoutes.patch(
    "/:id",
    requireAuth,
    requireAccess({
        roles: [Role.ADMIN, Role.AGENT],
    }),
    validate({ params: ticketIdParamSchema, body: updateTicketSchema }),
    (req, res, next) => {
        ticketController.update(req, res).catch(next);
    }
);
ticketRoutes.delete(
    "/:id",
    requireAuth,
    requireAccess({
        roles: [Role.ADMIN],
    }),
    validate({ params: ticketIdParamSchema }),
    (req, res, next) => {
        ticketController.delete(req, res).catch(next);
    }
);
ticketRoutes.post(
    "/:id/assign",
    requireAuth,
    requireAccess({ roles: [Role.ADMIN, Role.AGENT] }),
    validate({ params: ticketIdParamSchema, body: assignTicketSchema }),
    (req, res, next) => {
        ticketController.assign(req, res).catch(next);
    }
);
