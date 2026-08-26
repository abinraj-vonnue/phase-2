import { Prisma } from "../../../generated/prisma/client.js";
import { NotFoundError } from "../../utils/errors.js";
import { TicketRepository } from "./ticket.repository.js";
import type {
    CreateTicketInput,
    ListTicketQuery,
    UpdateTicketInput,
} from "./ticket.schema.js";

const repository = new TicketRepository();

export class TicketService {
    async getTicketById(ticketId: number) {
        const ticket = await repository.findById(ticketId);

        if (!ticket) {
            throw new NotFoundError("TICKET_NOT_FOUND", "Ticket not found");
        }

        return ticket;
    }

    async listTickets(input: ListTicketQuery) {
        const { items, total } = await repository.findMany(input);

        return {
            data: items,
            pagination: {
                page: input.page,
                limit: input.limit,
                total,
                totalPages: Math.ceil(total / input.limit),
            },
        };
    }

    async createTicket(input: CreateTicketInput) {
        return repository.create(input);
    }

    async updateTicket(ticketId: number, input: UpdateTicketInput) {
        await this.getTicketById(ticketId);
        const updateData: Prisma.ticketsUncheckedUpdateInput = {};
        if (input.title !== undefined) {
            updateData.title = input.title;
        }
        if (input.description !== undefined) {
            updateData.description = input.description;
        }

        if (input.status !== undefined) {
            updateData.status = input.status;
        }

        if (input.priority !== undefined) {
            updateData.priority = input.priority;
        }

        if (input.category_id !== undefined) {
            updateData.category_id = input.category_id;
        }

        return repository.update(ticketId, updateData);
    }

    async deleteTicket(ticketId: number) {
        const ticket = await this.getTicketById(ticketId);

        return repository.delete(ticket.ticket_id);
    }

    async assignTicket(ticketId: number, userId: number) {
        await this.getTicketById(ticketId);

        return repository.assign(ticketId, userId);
    }
}
