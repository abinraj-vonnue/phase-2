import { Role } from "../../generated/prisma/enums";
import jwt from "jsonwebtoken";
import { AuthUser } from "../types/auth";

export type AuthPayload = {
    userId: string;
    email: string;
    username: string;
    role: Role;
};

type JwtPayload = AuthUser & jwt.JwtPayload;
export function signToken(payload: AuthPayload): string {
    return jwt.sign(payload, process.env.JWT_SECRET as jwt.Secret, {
        expiresIn: process.env.JWT_EXPIRES_IN as NonNullable<
            jwt.SignOptions["expiresIn"]
        >,
    });
}
export function verifyToken(token: string): AuthUser {
    const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET as jwt.Secret
    ) as JwtPayload;
    return {
        userId: decoded.userId,
        email: decoded.email,
        username: decoded.username,
        role: decoded.role,
    };
}
