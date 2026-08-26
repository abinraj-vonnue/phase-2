import type { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "../utils/errors";
import { AuthenticatedRequest } from "../types/auth";
import { verifyToken } from "../utils/jwt";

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
        console.log("Auth header", request.headers.authorization);

        console.log("token", token);
        (request as AuthenticatedRequest).user = verifyToken(token);
        next();
    } catch (error) {
        console.error("JWT ERROR ", error);
        next(new UnauthorizedError());
    }
}
