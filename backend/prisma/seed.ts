import { Pool } from "pg";
import "dotenv/config";
import { env } from "prisma/config";
import { Issue, PrismaClient, Project, User } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcrypt";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is not defined");
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    await prisma.issue.deleteMany({});
    // await prisma.profile.deleteMany({});
    await prisma.user.deleteMany({});

    const passwordHash = {
        abin: await bcrypt.hash("abin@123", 10),
        rahul: await bcrypt.hash("rahul@123", 10),
        anu: await bcrypt.hash("anu@1234", 10),
    };

    const users: User[] = await prisma.user.createManyAndReturn({
        data: [
            {
                name: "Abin Raj",
                email: "abin@example.com",
                username: "abinraj",
                passwordHash: passwordHash.abin,
                role: "ADMIN",
            },
            {
                name: "Rahul Kumar",
                email: "rahul@example.com",
                username: "rahul",
                passwordHash: passwordHash.rahul,
                role: "USER",
            },
            {
                name: "Anu Thomas",
                email: "anu@example.com",
                username: "anu",
                passwordHash: passwordHash.anu,
                role: "USER",
            },
        ],
    });
    const projects: Project[] = await prisma.project.createManyAndReturn({
        data: [
            {
                name: "TicketFlow",
                description: "Customer support ticket management platform.",
                status: "active",
                userId: users[1].id,
            },
            {
                name: "DevBoard",
                description:
                    "Project management dashboard for development teams.",
                status: "active",
                userId: users[1].id,
            },
            {
                name: "CloudSync",
                description:
                    "File synchronization service for multiple devices.",
                status: "planning",
                userId: users[1].id,
            },
            {
                name: "ShopCart",
                description: "E-commerce platform for online shopping.",
                status: "completed",
                userId: users[1].id,
            },
            {
                name: "PulseAPI",
                description:
                    "Monitoring and analytics API for web applications.",
                status: "active",
                userId: users[1].id,
            },
            {
                name: "NoteSpace",
                description:
                    "Collaborative note-taking and documentation platform.",
                status: "archived",
                userId: users[1].id,
            },
            {
                name: "TaskForge",
                description:
                    "Team task tracking and workflow automation platform.",
                status: "planning",
                userId: users[1].id,
            },
            {
                name: "AuthHub",
                description:
                    "Centralized authentication and user management service.",
                status: "active",
                userId: users[1].id,
            },
        ],
    });
    const user1 = users[1];
    const getProjectId = (name: string) => {
        const project = projects.find((p) => p.name === name);
        if (!project) throw new Error(`project ${name} not found`);

        return project.id;
    };
    const _issues: Issue[] = await prisma.issue.createManyAndReturn({
        data: [
            // TicketFlow
            {
                projectId: getProjectId("TicketFlow"),
                title: "Login button not working",
                description:
                    "Users are unable to log in with valid credentials.",
                createdById: user1.id,
                opened_on: new Date("2026-08-20"),
                due_on: new Date("2026-08-25"),
                state: "open",
                priority: "urgent",
                tags: ["bug", "frontend"],
            },
            {
                projectId: getProjectId("TicketFlow"),
                title: "Ticket filtering is slow",
                description:
                    "Filtering tickets takes several seconds with a large dataset.",
                createdById: user1.id,
                opened_on: new Date("2026-08-18"),
                due_on: new Date("2026-09-02"),
                state: "open",
                priority: "medium",
                tags: ["performance", "backend"],
            },
            {
                projectId: getProjectId("TicketFlow"),
                title: "Add ticket priority",
                description:
                    "Tickets should support low, medium, high, and urgent priorities.",
                createdById: user1.id,
                opened_on: new Date("2026-08-15"),
                due_on: new Date("2026-08-30"),
                state: "open",
                priority: "low",
                tags: ["feature", "backend"],
            },
            {
                projectId: getProjectId("TicketFlow"),
                title: "Incorrect ticket count",
                description:
                    "The dashboard displays an incorrect number of open tickets.",
                createdById: user1.id,
                opened_on: new Date("2026-08-05"),
                due_on: new Date("2026-08-10"),
                closed_on: new Date("2026-08-07"),
                state: "closed",
                priority: "high",
                tags: ["bug", "frontend"],
            },

            // DevBoard
            {
                projectId: getProjectId("DevBoard"),
                title: "Project cards overlap",
                description:
                    "Project cards overlap when the browser width is reduced.",
                createdById: user1.id,
                opened_on: new Date("2026-08-19"),
                due_on: new Date("2026-08-26"),
                state: "open",
                priority: "high",
                tags: ["bug", "frontend"],
            },
            {
                projectId: getProjectId("DevBoard"),
                title: "Add team members",
                description: "Projects should support multiple team members.",
                createdById: user1.id,
                opened_on: new Date("2026-08-16"),
                due_on: new Date("2026-09-05"),
                state: "open",
                priority: "medium",
                tags: ["feature", "backend"],
            },
            {
                projectId: getProjectId("DevBoard"),
                title: "Improve project search",
                description:
                    "Project search should return results while typing.",
                createdById: user1.id,
                opened_on: new Date("2026-08-02"),
                due_on: new Date("2026-08-08"),
                closed_on: new Date("2026-08-06"),
                state: "closed",
                priority: "low",
                tags: ["feature", "frontend"],
            },

            // CloudSync
            {
                projectId: getProjectId("CloudSync"),
                title: "Large files fail to sync",
                description:
                    "Files larger than 500MB occasionally fail during synchronization.",
                createdById: user1.id,
                opened_on: new Date("2026-08-21"),
                due_on: new Date("2026-08-27"),
                state: "open",
                priority: "urgent",
                tags: ["bug", "backend"],
            },
            {
                projectId: getProjectId("CloudSync"),
                title: "Add sync progress indicator",
                description: "Show upload and download progress to users.",
                createdById: user1.id,
                opened_on: new Date("2026-08-14"),
                due_on: new Date("2026-09-03"),
                state: "open",
                priority: "medium",
                tags: ["feature", "frontend"],
            },
            {
                projectId: getProjectId("CloudSync"),
                title: "Storage calculation incorrect",
                description:
                    "The dashboard sometimes reports incorrect storage usage.",
                createdById: user1.id,
                opened_on: new Date("2026-08-01"),
                due_on: new Date("2026-08-06"),
                closed_on: new Date("2026-08-04"),
                state: "closed",
                priority: "high",
                tags: ["bug", "backend"],
            },

            // ShopCart
            {
                projectId: getProjectId("ShopCart"),
                title: "Cart items disappear",
                description:
                    "Items added to the cart disappear after refreshing the page.",
                createdById: user1.id,
                opened_on: new Date("2026-07-25"),
                due_on: new Date("2026-08-22"),
                state: "open",
                priority: "high",
                tags: ["bug", "frontend"],
            },
            {
                projectId: getProjectId("ShopCart"),
                title: "Payment confirmation delayed",
                description:
                    "Successful payments sometimes take several minutes to appear.",
                createdById: user1.id,
                opened_on: new Date("2026-07-20"),
                due_on: new Date("2026-07-24"),
                closed_on: new Date("2026-07-23"),
                state: "closed",
                priority: "urgent",
                tags: ["bug", "backend"],
            },

            // PulseAPI
            {
                projectId: getProjectId("PulseAPI"),
                title: "Metrics endpoint is slow",
                description:
                    "The metrics endpoint becomes slow under heavy load.",
                createdById: user1.id,
                opened_on: new Date("2026-08-17"),
                due_on: new Date("2026-08-24"),
                state: "open",
                priority: "high",
                tags: ["performance", "backend"],
            },
            {
                projectId: getProjectId("PulseAPI"),
                title: "Add uptime monitoring",
                description:
                    "Track service uptime and display historical availability.",
                createdById: user1.id,
                opened_on: new Date("2026-08-11"),
                due_on: new Date("2026-09-01"),
                state: "open",
                priority: "medium",
                tags: ["feature", "backend"],
            },
            {
                projectId: getProjectId("PulseAPI"),
                title: "Incorrect response time",
                description:
                    "API response time is sometimes reported incorrectly.",
                createdById: user1.id,
                opened_on: new Date("2026-07-30"),
                due_on: new Date("2026-08-04"),
                closed_on: new Date("2026-08-02"),
                state: "closed",
                priority: "medium",
                tags: ["bug", "backend"],
            },

            // NoteSpace
            {
                projectId: getProjectId("NoteSpace"),
                title: "Markdown preview is broken",
                description:
                    "Some Markdown elements are not rendered correctly.",
                createdById: user1.id,
                opened_on: new Date("2026-07-18"),
                due_on: new Date("2026-08-20"),
                state: "open",
                priority: "high",
                tags: ["bug", "frontend"],
            },
            {
                projectId: getProjectId("NoteSpace"),
                title: "Add document sharing",
                description:
                    "Allow users to share documents with other team members.",
                createdById: user1.id,
                opened_on: new Date("2026-07-10"),
                due_on: new Date("2026-07-18"),
                closed_on: new Date("2026-07-16"),
                state: "closed",
                priority: "low",
                tags: ["feature", "backend"],
            },

            // TaskForge
            {
                projectId: getProjectId("TaskForge"),
                title: "Create recurring tasks",
                description:
                    "Users should be able to create tasks that repeat automatically.",
                createdById: user1.id,
                opened_on: new Date("2026-08-09"),
                due_on: new Date("2026-09-04"),
                state: "open",
                priority: "medium",
                tags: ["feature", "backend"],
            },
            {
                projectId: getProjectId("TaskForge"),
                title: "Task status not updating",
                description:
                    "Changing a task status does not immediately update the board.",
                createdById: user1.id,
                opened_on: new Date("2026-08-06"),
                due_on: new Date("2026-08-23"),
                state: "open",
                priority: "high",
                tags: ["bug", "frontend"],
            },

            // AuthHub
            {
                projectId: getProjectId("AuthHub"),
                title: "Password reset email not sent",
                description: "Some users do not receive password reset emails.",
                createdById: user1.id,
                opened_on: new Date("2026-08-22"),
                due_on: new Date("2026-08-26"),
                state: "open",
                priority: "urgent",
                tags: ["bug", "backend"],
            },
            {
                projectId: getProjectId("AuthHub"),
                title: "Add GitHub authentication",
                description:
                    "Allow users to sign in using their GitHub account.",
                createdById: user1.id,
                opened_on: new Date("2026-08-13"),
                due_on: new Date("2026-09-06"),
                state: "open",
                priority: "medium",
                tags: ["feature", "backend"],
            },
            {
                projectId: getProjectId("AuthHub"),
                title: "Session expires too early",
                description:
                    "User sessions are occasionally invalidated before the configured expiry time.",
                createdById: user1.id,
                opened_on: new Date("2026-08-03"),
                due_on: new Date("2026-08-10"),
                closed_on: new Date("2026-08-08"),
                state: "closed",
                priority: "high",
                tags: ["bug", "backend"],
            },
        ],
    });
}

main()
    .then(async () => {
        console.log(`DB seeded`);
        await prisma.$disconnect();
        await pool.end();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        await pool.end();
        process.exit(1);
    });
