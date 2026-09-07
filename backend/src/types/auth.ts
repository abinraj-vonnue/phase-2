import { Request } from "express";
import { Role } from "../../generated/prisma/enums";

export type AuthUser = {
    userId: string;
    email: string;
    username: string;
    role: Role;
};

export type AuthenticatedRequest = Request & { user: AuthUser };
