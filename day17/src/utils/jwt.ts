import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { Role } from "../../generated/prisma/index.js";
import { AccountType, AuthUser } from "../types/auth.js";

type AuthPayload = {
    account_id: number;
    account_type: AccountType;
    role?: Role;
};

type JwtPayload = AuthUser & jwt.JwtPayload;
export function signToken(payload: AuthPayload): string {
    return jwt.sign(payload, env.JWT_SECRET as jwt.Secret, {
        expiresIn: env.JWT_EXPIRES_IN as NonNullable<
            jwt.SignOptions["expiresIn"]
        >,
    });
}

export function verifyToken(token: string): AuthUser {
    const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
    return {
        account_id: decoded.account_id,
        account_type: decoded.account_type,
        role: decoded.role,
    };
}
