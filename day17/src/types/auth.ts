import { Role } from "../../generated/prisma";
import { Request } from "express";

export type AccountType = "USER" | "CUSTOMER";

export type AuthUser = {
    account_id: number;
    account_type: AccountType;
    role?: Role | undefined;
};

export type AuthenticatedRequest = Request & { user?: AuthUser };
