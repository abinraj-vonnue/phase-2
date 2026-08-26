import type { Request, Response } from "express";
import { TicketService } from "./ticket.service.js";
import type {
    CreateTicketInput,
    ListTicketQuery,
    UpdateTicketInput,
} from "./ticket.schema.js";

const ticketService = new TicketService();

export class TicketController {
    async list(request: Request, response: Response) {
        const result = await ticketService.listTickets(
            request.query as unknown as ListTicketQuery
        );

        response.json(result);
    }

    async getById(request: Request, response: Response) {
        const ticket = await ticketService.getTicketById(
            Number(request.params.id)
        );

        response.json({ data: ticket });
    }

    async create(request: Request, response: Response) {
        const ticket = await ticketService.createTicket(
            request.body as CreateTicketInput
        );

        response.status(201).json({ data: ticket });
    }

    async update(request: Request, response: Response) {
        const ticket = await ticketService.updateTicket(
            Number(request.params.id),
            request.body as UpdateTicketInput
        );

        response.json({ data: ticket });
    }

    async delete(request: Request, response: Response) {
        const ticket = await ticketService.deleteTicket(
            Number(request.params.id)
        );

        response.json({ data: ticket });
    }

    async assign(request: Request, response: Response) {
        console.log(request.body.assignee_id);
        const ticket = await ticketService.assignTicket(
            Number(request.params.id),
            Number(request.body.assignee_id)
        );

        response.json({ data: ticket });
    }
}

export const ticketController = new TicketController();
