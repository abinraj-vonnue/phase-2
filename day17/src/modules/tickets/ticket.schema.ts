import { z } from "zod";
import { TicketPriority, TicketStatus } from "../../../generated/prisma";
export const ticketIdParamSchema = z.object({
    id: z.coerce.number().int().positive(),
});
export const assignTicketSchema = z.object({
    assignee_id: z.number().int().positive(),
});
export const paginationQuerySchema = z.object({
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(100).default(20),
});

export const createTicketSchema = z.object({
    title: z.string().trim().min(3).max(120),
    description: z.string().trim().min(10).max(5000),
    status: z.nativeEnum(TicketStatus),
    priority: z.nativeEnum(TicketPriority),
    customer_id: z.number().int().positive(),
    category_id: z.number().int().positive(),
});

export const listTicketsQuerySchema = paginationQuerySchema.extend({
    status: z.nativeEnum(TicketStatus),
    priority: z.nativeEnum(TicketPriority),
    assigneeId: z.coerce.number().int().positive().optional(),
    search: z.string().optional(),
    sortField: z
        .enum(["created_at", "priority", "status", "title"])
        .default("created_at"),
    sortDirection: z.enum(["asc", "desc"]).default("desc"),
});

export const updateTicketSchema = z
    .object({
        title: z.string().trim().min(3).max(120).optional(),
        description: z.string().trim().min(10).max(5000).optional(),
        status: z.nativeEnum(TicketStatus).optional(),
        priority: z.nativeEnum(TicketPriority).optional(),
        category_id: z.number().int().positive(),
    })
    .refine((value) => Object.keys(value).length > 0, {
        message: "must provide atleast one valuenext",
    });

export type CreateTicketInput = z.infer<typeof createTicketSchema>;
export type ListTicketQuery = z.infer<typeof listTicketsQuerySchema>;
export type UpdateTicketInput = z.infer<typeof updateTicketSchema>;
