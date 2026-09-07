import { prisma } from "../../db/prisma";

export class AuthRepository {
    async getUser(email: string) {
        return prisma.user.findUnique({ where: { email } });
    }
    async me(userId: string) {
        return prisma.user.findUniqueOrThrow({ where: { id: userId } });
    }
}
