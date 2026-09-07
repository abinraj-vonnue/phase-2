import { NextFunction, Request, response, Response } from "express";
import { Prisma } from "../../generated/prisma/client";
import { AppError } from "../utils/error";
import { ZodError } from "zod";

export function errorHandler(
    error: unknown,
    req: Request,
    res: Response,
    next: NextFunction
) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
        res.status(400).json({
            error: {
                code: "DATABASE ERROR",
                message: "DATABASE request failed",
            },
        });
    }
    if (error instanceof AppError) {
        res.status(error.statusCode).json({
            error: {
                code: error.code,
                message: error.message,
            },
        });
    }
    if (error instanceof ZodError) {
        res.status(400).json({
            error: {
                code: "VALIDATION_ERROR",
                message: "REQUEST VALIDATION FAILED",
                details: error.flatten(),
            },
        });
    }

    res.status(500).json({
        error: {
            code: "INTERNAL_SERVER_ERROR",
            message:
                error instanceof Error
                    ? error.message
                    : "Unexpected Error occured",
        },
    });
}
