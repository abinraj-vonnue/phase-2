import { prisma } from "../../db/prisma";

export class CustomerRepository {
    async findMany() {
        return prisma.customers.findMany({
            select: {
                customer_id: true,
                email: true,
                name: true,
            },
        });
    }
}
