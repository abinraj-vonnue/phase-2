import type { Prisma } from "../../../generated/prisma/client.js";
import { prisma } from "../../db/prisma.js";
import type {
    CreateTicketInput,
    ListTicketQuery,
    UpdateTicketInput,
} from "./ticket.schema.js";

export class TicketRepository {
    async findById(id: number) {
        return prisma.tickets.findUnique({
            where: { ticket_id: id },
        });
    }

    async findMany(filters: ListTicketQuery) {
        const where: Prisma.ticketsWhereInput = {
            ...(filters.status ? { status: filters.status } : {}),
            ...(filters.priority ? { priority: filters.priority } : {}),
            ...(filters.assigneeId
                ? {
                      assignments: {
                          some: {
                              user_id: filters.assigneeId,
                          },
                      },
                  }
                : {}),
            ...(filters.search
                ? {
                      OR: [
                          {
                              title: {
                                  contains: filters.search,
                                  mode: "insensitive",
                              },
                          },
                          {
                              description: {
                                  contains: filters.search,
                                  mode: "insensitive",
                              },
                          },
                      ],
                  }
                : {}),
        };

        const [items, total] = await Promise.all([
            prisma.tickets.findMany({
                where,
                skip: (filters.page - 1) * filters.limit,
                take: filters.limit,
                orderBy: {
                    [filters.sortField]: filters.sortDirection,
                },
            }),
            prisma.tickets.count({ where }),
        ]);

        return { items, total };
    }

    async create(data: CreateTicketInput) {
        return prisma.tickets.create({
            data,
        });
    }

    async update(id: number, data: Prisma.ticketsUncheckedUpdateInput) {
        return prisma.tickets.update({
            where: { ticket_id: id },
            data,
        });
    }

    async delete(id: number) {
        return prisma.tickets.delete({
            where: { ticket_id: id },
        });
    }

    async assign(id: number, assignee_id: number) {
        return prisma.assignments.upsert({
            where: {
                ticket_id_user_id: {
                    ticket_id: id,
                    user_id: assignee_id,
                },
            },
            update: {},
            create: {
                ticket_id: id,
                user_id: assignee_id,
            },
        });
    }
}
