import { randomUUID } from "crypto";
import type { Request, Response, NextFunction } from "express";

export function requestId(
    _request: Request,
    response: Response,
    next: NextFunction
) {
    const id = randomUUID();
    response.locals.requestId = id;
    response.setHeader("Request-ID", id);
    next();
}
