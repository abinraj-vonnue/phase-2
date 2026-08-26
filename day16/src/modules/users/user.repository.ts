import { prisma } from "../../db/prisma";

export class UserRepository {
    async findMany() {
        return prisma.users.findMany({
            select: {
                user_id: true,
                email: true,
                name: true,
            },
        });
    }
}
