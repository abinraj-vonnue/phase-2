import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client.js";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

type SeedCategory = {
    category: string;
};

type SeedCustomer = {
    name: string;
    email: string;
    password: string;
};

type SeedUser = {
    name: string;
    email: string;
    role: "AGENT" | "ADMIN";
    password: string;
};

const categories: SeedCategory[] = [
    { category: "Technical Support" },
    { category: "Billing" },
];

const customers: SeedCustomer[] = [
    {
        name: "Alice",
        email: "alice@example.com",
        password: "Alice123",
    },
    {
        name: "Bob",
        email: "bob@example.com",
        password: "Bob12345",
    },
];

const users: SeedUser[] = [
    {
        name: "Sarah",
        email: "sarah@example.com",
        role: "AGENT" as const,
        password: "Sarah123",
    },
    {
        name: "David",
        email: "david@example.com",
        role: "AGENT" as const,
        password: "David123",
    },
];

async function upsertCategory(category: SeedCategory) {
    return prisma.categories.upsert({
        where: { category: category.category },
        update: {},
        create: category,
    });
}

async function upsertCustomer(customer: SeedCustomer) {
    const passwordHash = await bcrypt.hash(customer.password, 10);

    return prisma.customers.upsert({
        where: { email: customer.email },
        update: { name: customer.name, passwordHash },
        create: {
            name: customer.name,
            email: customer.email,
            passwordHash,
        },
    });
}

async function upsertUser(user: SeedUser) {
    const passwordHash = await bcrypt.hash(user.password, 10);
    return prisma.users.upsert({
        where: { email: user.email },
        update: { name: user.name, role: user.role, passwordHash },
        create: {
            email: user.email,
            name: user.name,
            role: user.role,
            passwordHash,
        },
    });
}

async function main() {
    await prisma.$executeRawUnsafe(`
        TRUNCATE TABLE
            status_history,
            comments,
            assignments,
            tickets,
            categories,
            customers,
            users
        RESTART IDENTITY CASCADE;
    `);

    const seededCategories = await Promise.all(categories.map(upsertCategory));
    const seededCustomers = await Promise.all(customers.map(upsertCustomer));
    const seededUsers = await Promise.all(users.map(upsertUser));

    const categoryByName = new Map(
        seededCategories.map((category) => [category.category, category])
    );

    const customerByEmail = new Map(
        seededCustomers.map((customer) => [customer.email, customer])
    );

    const userByEmail = new Map(seededUsers.map((user) => [user.email, user]));

    const passwordTicket = await prisma.tickets.create({
        data: {
            title: "Unable to reset password",
            description: "Password reset emails are not arriving.",
            status: "OPEN",
            priority: "HIGH",
            customer_id: customerByEmail.get("alice@example.com")!.customer_id,
            category_id: categoryByName.get("Technical Support")!.category_id,
        },
    });

    const paymentTicket = await prisma.tickets.create({
        data: {
            title: "Payment charged twice",
            description: "Customer was charged twice during checkout.",
            status: "IN_PROGRESS",
            priority: "HIGH",
            customer_id: customerByEmail.get("bob@example.com")!.customer_id,
            category_id: categoryByName.get("Billing")!.category_id,
        },
    });

    await prisma.assignments.upsert({
        where: {
            ticket_id_user_id: {
                ticket_id: passwordTicket.ticket_id,
                user_id: userByEmail.get("sarah@example.com")!.user_id,
            },
        },
        update: {},
        create: {
            ticket_id: passwordTicket.ticket_id,
            user_id: userByEmail.get("sarah@example.com")!.user_id,
        },
    });

    await prisma.assignments.upsert({
        where: {
            ticket_id_user_id: {
                ticket_id: paymentTicket.ticket_id,
                user_id: userByEmail.get("david@example.com")!.user_id,
            },
        },
        update: {},
        create: {
            ticket_id: paymentTicket.ticket_id,
            user_id: userByEmail.get("david@example.com")!.user_id,
        },
    });

    await prisma.comments.createMany({
        data: [
            {
                ticket_id: passwordTicket.ticket_id,
                customer_id:
                    customerByEmail.get("alice@example.com")!.customer_id,
                text: "This issue started this morning.",
            },
            {
                ticket_id: passwordTicket.ticket_id,
                user_id: userByEmail.get("sarah@example.com")!.user_id,
                text: "We're investigating the email service.",
            },
            {
                ticket_id: paymentTicket.ticket_id,
                customer_id:
                    customerByEmail.get("bob@example.com")!.customer_id,
                text: "The amount was deducted twice.",
            },
        ],
    });

    await prisma.status_history.createMany({
        data: [
            {
                ticket_id: passwordTicket.ticket_id,
                previous_status: null,
                new_status: "open",
                updated_by: userByEmail.get("sarah@example.com")!.user_id,
            },
            {
                ticket_id: paymentTicket.ticket_id,
                previous_status: "open",
                new_status: "in_progress",
                updated_by: userByEmail.get("david@example.com")!.user_id,
            },
        ],
    });
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (error) => {
        console.error("Seed failed:", error);
        await prisma.$disconnect();
        process.exit(1);
    });
