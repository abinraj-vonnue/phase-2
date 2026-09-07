import { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "../utils/error";
import { AuthenticatedRequest } from "../types/auth";
import { verifyToken } from "../utils/jwt";

export function requireAuth(req: Request, _res: Response, next: NextFunction) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith(`Bearer`)) {
            throw new UnauthorizedError();
        }
        const token = authHeader.slice(7);

        (req as AuthenticatedRequest).user = verifyToken(token);
        next();
    } catch (e) {
        console.error("JWT ERROR ", e);
        next(new UnauthorizedError());
    }
}
