export class AppError extends Error {
    public readonly statusCode: number;
    public readonly code: string;
    constructor(statusCode: number, code: string, message: string) {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
    }
}

export class NotFoundError extends AppError {
    constructor(code: string, message: string) {
        super(404, code, message);
    }
}
export class ForbiddenError extends AppError {
    constructor(message = "Unauthorized") {
        super(403, "FORBIDDEN", message);
    }
}
export class UnauthorizedError extends AppError {
    constructor(message = "Unauthorized") {
        super(401, "UNAUTHORIZED", message);
    }
}

export class ConflictError extends AppError {
    constructor(code: string, message: string) {
        super(409, code, message);
    }
}
