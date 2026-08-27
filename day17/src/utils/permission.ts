import { Role, type tickets, type users } from "../../generated/prisma";
import type { Request } from "express";
import type { AuthenticatedRequest, AuthUser } from "../types/auth";

export function canViewTicket(user: AuthUser, ticket: tickets) {
    if (user.account_type === "USER") return true;
    return ticket.customer_id === user.account_id;
}
export function canAssignTicket(user: AuthUser, assignee_id: users["user_id"]) {
    if (user.account_type !== "USER") return false;

    if (user.role === Role.ADMIN) return true;

    return user.role === Role.AGENT && assignee_id === user.account_id;
}

export function authUser(request: Request) {
    return (request as AuthenticatedRequest).user!;
}
