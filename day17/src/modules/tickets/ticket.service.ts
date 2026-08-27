import { Prisma } from "../../../generated/prisma/client.js";
import type { AuthUser } from "../../types/auth.js";
import { ForbiddenError, NotFoundError } from "../../utils/errors.js";
import { canAssignTicket, canViewTicket } from "../../utils/permission.js";
import { TicketRepository } from "./ticket.repository.js";
import type {
    CreateTicketInput,
    ListTicketQuery,
    UpdateTicketInput,
} from "./ticket.schema.js";

const repository = new TicketRepository();

export class TicketService {
    async getTicketById(ticketId: number, user: AuthUser) {
        const ticket = await repository.findById(ticketId);

        if (!ticket) {
            throw new NotFoundError("TICKET_NOT_FOUND", "Ticket not found");
        }
        if (!canViewTicket(user, ticket)) {
            throw new ForbiddenError("You are not allowed to view this ticket");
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

    async createTicket(input: CreateTicketInput, user: AuthUser) {
        return repository.create({
            ...input,
            customer_id:
                user.account_type === "CUSTOMER"
                    ? user.account_id
                    : input.customer_id,
        });
    }

    async updateTicket(ticketId: number, input: UpdateTicketInput) {
        const ticket = await repository.findById(ticketId);
        if (!ticket) {
            throw new NotFoundError("TICKET_NOT_FOUND", "Ticket not found");
        }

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
        const ticket = await repository.findById(ticketId);
        if (!ticket) {
            throw new NotFoundError("TICKET_NOT_FOUND", "Ticket not found");
        }

        return repository.delete(ticket.ticket_id);
    }

    async assignTicket(ticketId: number, userId: number, user: AuthUser) {
        const ticket = await repository.findById(ticketId);
        if (!ticket) {
            throw new NotFoundError("TICKET_NOT_FOUND", "Ticket not found");
        }

        if (!canAssignTicket(user, userId)) {
            throw new ForbiddenError(
                "You are not allowed to assign this ticket"
            );
        }

        return repository.assign(ticketId, userId);
    }
}
