import { User } from "../../../generated/prisma/client";
import { NotFoundError, UnauthorizedError } from "../../utils/error";
import { signToken, verifyToken } from "../../utils/jwt";
import { AuthRepository } from "./auth.repo";
import { LoginInput } from "./auth.schema";
import bcrypt from "bcrypt";

const authRepo = new AuthRepository();

function toSafeUser(user: User) {
    const { passwordHash, ...safeUser } = user;
    return safeUser;
}

export class AuthService {
    async login(input: LoginInput) {
        const user = await authRepo.getUser(input.email);
        if (!user) {
            throw new UnauthorizedError("Invalid email or password");
        }
        const isPasswordValid = await bcrypt.compare(
            input.password,
            user.passwordHash
        );
        if (!isPasswordValid) {
            throw new UnauthorizedError("Invalid email or password");
        }
        return {
            user: toSafeUser(user),
            token: signToken({
                userId: user.id,
                username: user.username,
                role: user.role,
                email: user.email,
            }),
        };
    }

    async me(userId: string) {
        const user = await authRepo.me(userId);

        return toSafeUser(user);
    }
}
