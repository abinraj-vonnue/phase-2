import type { NextFunction, Request, Response } from "express";
import { ForbiddenError, UnauthorizedError } from "../utils/errors";
import { AccountType, AuthenticatedRequest } from "../types/auth";
import { verifyToken } from "../utils/jwt";
import { Role } from "../../generated/prisma";

type AccessOptions = {
    accountTypes?: AccountType[];
    roles?: Role[];
};

export function requireAuth(
    request: Request,
    _response: Response,
    next: NextFunction
) {
    try {
        const authHeader = request.headers.authorization;
        if (!authHeader?.startsWith("Bearer")) {
            throw new UnauthorizedError();
        }

        const token = authHeader.slice(7);
        (request as AuthenticatedRequest).user = verifyToken(token);
        next();
    } catch (error) {
        console.error("JWT ERROR ", error);
        next(new UnauthorizedError());
    }
}

export function requireAccess(options: AccessOptions) {
    return (request: Request, _response: Response, next: NextFunction) => {
        const authRequest = request as AuthenticatedRequest;
        if (!authRequest.user) {
            next(new UnauthorizedError());
            return;
        }
        const { account_type, role } = authRequest.user;
        const accountTypeAllowed =
            options.accountTypes?.includes(account_type) ?? false;
        const roleAllowed =
            role !== undefined && (options.roles?.includes(role) ?? false);
        const hasAccountTypeRule = options.accountTypes !== undefined;
        const hasRoleRule = options.roles !== undefined;
        const allowed =
            (hasAccountTypeRule && accountTypeAllowed) ||
            (hasRoleRule && roleAllowed);
        if (!allowed) {
            next(new ForbiddenError());
            return;
        }
        next();
    };
}
