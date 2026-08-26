import { Role } from "../../../generated/prisma";
import { prisma } from "../../db/prisma";
import { RegisterInput } from "./auth.schemas";

export class AuthRepository {
    async getUser(email: string) {
        return prisma.users.findUnique({
            where: { email },
        });
    }
    async createUser(input: RegisterInput, passwordHash: string) {
        return prisma.users.create({
            data: {
                email: input.email,
                name: input.name,
                role: Role.AGENT,
                passwordHash,
            },
        });
    }
    async getCustomer(email: string) {
        return prisma.customers.findUnique({
            where: { email },
        });
    }
    async createCustomer(input: RegisterInput, passwordHash: string) {
        return prisma.customers.create({
            data: {
                name: input.name,
                email: input.email,
                passwordHash,
            },
        });
    }
}
