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

export const ticketRoutes = Router();

ticketRoutes.get(
    "/",
    validate({ query: listTicketsQuerySchema }),
    (req, res, next) => {
        ticketController.list(req, res).catch(next);
    }
);
ticketRoutes.get(
    "/:id",
    validate({ params: ticketIdParamSchema }),
    (req, res, next) => {
        ticketController.getById(req, res).catch(next);
    }
);

ticketRoutes.post(
    "/",
    validate({ body: createTicketSchema }),
    (req, res, next) => {
        ticketController.create(req, res).catch(next);
    }
);

ticketRoutes.patch(
    "/:id",
    validate({ params: ticketIdParamSchema, body: updateTicketSchema }),
    (req, res, next) => {
        ticketController.update(req, res).catch(next);
    }
);
ticketRoutes.delete(
    "/:id",
    validate({ params: ticketIdParamSchema }),
    (req, res, next) => {
        ticketController.delete(req, res).catch(next);
    }
);
ticketRoutes.post(
    "/:id/assign",
    validate({ params: ticketIdParamSchema, body: assignTicketSchema }),
    (req, res, next) => {
        ticketController.assign(req, res).catch(next);
    }
);
