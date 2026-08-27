import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { AppError } from "../utils/errors";
import { Prisma } from "../../generated/prisma/client";
import { env } from "../config/env";

export function notFoundHandler(
    _request: Request,
    response: Response,
    _next: NextFunction
) {
    const requestId = response.locals.requestId;
    response.status(404).json({
        error: {
            code: "NOT_FOUND",
            message: "Route not found",
            requestId,
        },
    });
}

export function errorHandler(
    error: unknown,
    request: Request,
    response: Response,
    _next: NextFunction
) {
    const requestId = response.locals.requestId;
    console.log({
        requestId,
        method: request.method,
        url: request.originalUrl,
        error: error instanceof Error ? error.message : error,
    });
    if (error instanceof ZodError) {
        response.status(400).json({
            error: {
                code: "VALIDATION_ERROR",
                message: "Request validation failed",
                details: error.flatten(),
                requestId,
            },
        });
        return;
    }
    if (error instanceof AppError) {
        response.status(error.statusCode).json({
            error: {
                code: error.code,
                message: error.message,
                requestId,
            },
        });
        return;
    }
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
        response.status(400).json({
            error: {
                code: "DATABASE_ERROR",
                message: "Database request failed",
                requestId,
            },
        });
        return;
    }
    response.status(500).json({
        error: {
            code: "INTERNAL_SERVER_ERROR",
            requestId,
        },
        message:
            env.NODE_ENV === "production"
                ? "An unexpected error occurred"
                : error instanceof Error
                  ? error.message
                  : "An unexpected error occurred",
    });
}
