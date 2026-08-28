import type { Issue } from "../types/issue";

export const issues: Issue[] = [
    // TicketFlow - Project 1
    {
        id: "1",
        projectId: "1",
        title: "Login button not working",
        description: "Users are unable to log in with valid credentials.",
        issuer: "abinraj",
        opened_on: new Date("2026-08-20"),
        state: "open",
        tags: [
            { type: "status", value: "urgent" },
            { type: "type", value: "bug" },
            { type: "component", value: "frontend" },
        ],
    },
    {
        id: "2",
        projectId: "1",
        title: "Ticket filtering is slow",
        description:
            "Filtering tickets takes several seconds with a large dataset.",
        issuer: "rahul-dev",
        opened_on: new Date("2026-08-18"),
        state: "open",
        tags: [
            { type: "type", value: "performance" },
            { type: "component", value: "backend" },
        ],
    },
    {
        id: "3",
        projectId: "1",
        title: "Add ticket priority",
        description:
            "Tickets should support low, medium, high, and urgent priorities.",
        issuer: "anu-dev",
        opened_on: new Date("2026-08-15"),
        state: "open",
        tags: [
            { type: "type", value: "feature" },
            { type: "component", value: "backend" },
        ],
    },
    {
        id: "4",
        projectId: "1",
        title: "Incorrect ticket count",
        description:
            "The dashboard displays an incorrect number of open tickets.",
        issuer: "vishnu-code",
        opened_on: new Date("2026-08-05"),
        closed_on: new Date("2026-08-07"),
        state: "closed",
        tags: [
            { type: "type", value: "bug" },
            { type: "component", value: "frontend" },
        ],
    },

    // DevBoard - Project 2
    {
        id: "5",
        projectId: "2",
        title: "Project cards overlap",
        description: "Project cards overlap when the browser width is reduced.",
        issuer: "arjun-dev",
        opened_on: new Date("2026-08-19"),
        state: "open",
        tags: [
            { type: "status", value: "high" },
            { type: "type", value: "bug" },
            { type: "component", value: "frontend" },
        ],
    },
    {
        id: "6",
        projectId: "2",
        title: "Add team members",
        description: "Projects should support multiple team members.",
        issuer: "meera-dev",
        opened_on: new Date("2026-08-16"),
        state: "open",
        tags: [
            { type: "type", value: "feature" },
            { type: "component", value: "backend" },
        ],
    },
    {
        id: "7",
        projectId: "2",
        title: "Improve project search",
        description: "Project search should return results while typing.",
        issuer: "rahul-dev",
        opened_on: new Date("2026-08-02"),
        closed_on: new Date("2026-08-06"),
        state: "closed",
        tags: [
            { type: "type", value: "feature" },
            { type: "component", value: "frontend" },
        ],
    },

    // CloudSync - Project 3
    {
        id: "8",
        projectId: "3",
        title: "Large files fail to sync",
        description:
            "Files larger than 500MB occasionally fail during synchronization.",
        issuer: "abinraj",
        opened_on: new Date("2026-08-21"),
        state: "open",
        tags: [
            { type: "status", value: "urgent" },
            { type: "type", value: "bug" },
            { type: "component", value: "backend" },
        ],
    },
    {
        id: "9",
        projectId: "3",
        title: "Add sync progress indicator",
        description: "Show upload and download progress to users.",
        issuer: "meera-dev",
        opened_on: new Date("2026-08-14"),
        state: "open",
        tags: [
            { type: "type", value: "feature" },
            { type: "component", value: "frontend" },
        ],
    },
    {
        id: "10",
        projectId: "3",
        title: "Storage calculation incorrect",
        description: "The dashboard sometimes reports incorrect storage usage.",
        issuer: "anu-dev",
        opened_on: new Date("2026-08-01"),
        closed_on: new Date("2026-08-04"),
        state: "closed",
        tags: [
            { type: "type", value: "bug" },
            { type: "component", value: "backend" },
        ],
    },

    // ShopCart - Project 4
    {
        id: "11",
        projectId: "4",
        title: "Cart items disappear",
        description:
            "Items added to the cart disappear after refreshing the page.",
        issuer: "arjun-dev",
        opened_on: new Date("2026-07-25"),
        state: "open",
        tags: [
            { type: "status", value: "high" },
            { type: "type", value: "bug" },
            { type: "component", value: "frontend" },
        ],
    },
    {
        id: "12",
        projectId: "4",
        title: "Payment confirmation delayed",
        description:
            "Successful payments sometimes take several minutes to appear.",
        issuer: "rahul-dev",
        opened_on: new Date("2026-07-20"),
        closed_on: new Date("2026-07-23"),
        state: "closed",
        tags: [
            { type: "type", value: "bug" },
            { type: "component", value: "backend" },
        ],
    },

    // PulseAPI - Project 5
    {
        id: "13",
        projectId: "5",
        title: "Metrics endpoint is slow",
        description: "The metrics endpoint becomes slow under heavy load.",
        issuer: "abinraj",
        opened_on: new Date("2026-08-17"),
        state: "open",
        tags: [
            { type: "status", value: "high" },
            { type: "type", value: "performance" },
            { type: "component", value: "backend" },
        ],
    },
    {
        id: "14",
        projectId: "5",
        title: "Add uptime monitoring",
        description:
            "Track service uptime and display historical availability.",
        issuer: "vishnu-code",
        opened_on: new Date("2026-08-11"),
        state: "open",
        tags: [
            { type: "type", value: "feature" },
            { type: "component", value: "backend" },
        ],
    },
    {
        id: "15",
        projectId: "5",
        title: "Incorrect response time",
        description: "API response time is sometimes reported incorrectly.",
        issuer: "meera-dev",
        opened_on: new Date("2026-07-30"),
        closed_on: new Date("2026-08-02"),
        state: "closed",
        tags: [
            { type: "type", value: "bug" },
            { type: "component", value: "backend" },
        ],
    },

    // NoteSpace - Project 6
    {
        id: "16",
        projectId: "6",
        title: "Markdown preview is broken",
        description: "Some Markdown elements are not rendered correctly.",
        issuer: "anu-dev",
        opened_on: new Date("2026-07-18"),
        state: "open",
        tags: [
            { type: "type", value: "bug" },
            { type: "component", value: "frontend" },
        ],
    },
    {
        id: "17",
        projectId: "6",
        title: "Add document sharing",
        description: "Allow users to share documents with other team members.",
        issuer: "arjun-dev",
        opened_on: new Date("2026-07-10"),
        closed_on: new Date("2026-07-16"),
        state: "closed",
        tags: [
            { type: "type", value: "feature" },
            { type: "component", value: "backend" },
        ],
    },

    // TaskForge - Project 7
    {
        id: "18",
        projectId: "7",
        title: "Create recurring tasks",
        description:
            "Users should be able to create tasks that repeat automatically.",
        issuer: "abinraj",
        opened_on: new Date("2026-08-09"),
        state: "open",
        tags: [
            { type: "type", value: "feature" },
            { type: "component", value: "backend" },
        ],
    },
    {
        id: "19",
        projectId: "7",
        title: "Task status not updating",
        description:
            "Changing a task status does not immediately update the board.",
        issuer: "rahul-dev",
        opened_on: new Date("2026-08-06"),
        state: "open",
        tags: [
            { type: "type", value: "bug" },
            { type: "component", value: "frontend" },
        ],
    },

    // AuthHub - Project 8
    {
        id: "20",
        projectId: "8",
        title: "Password reset email not sent",
        description: "Some users do not receive password reset emails.",
        issuer: "anu-dev",
        opened_on: new Date("2026-08-22"),
        state: "open",
        tags: [
            { type: "status", value: "urgent" },
            { type: "type", value: "bug" },
            { type: "component", value: "backend" },
        ],
    },
    {
        id: "21",
        projectId: "8",
        title: "Add GitHub authentication",
        description: "Allow users to sign in using their GitHub account.",
        issuer: "vishnu-code",
        opened_on: new Date("2026-08-13"),
        state: "open",
        tags: [
            { type: "type", value: "feature" },
            { type: "component", value: "backend" },
        ],
    },
    {
        id: "22",
        projectId: "8",
        title: "Session expires too early",
        description:
            "User sessions are occasionally invalidated before the configured expiry time.",
        issuer: "arjun-dev",
        opened_on: new Date("2026-08-03"),
        closed_on: new Date("2026-08-08"),
        state: "closed",
        tags: [
            { type: "type", value: "bug" },
            { type: "component", value: "backend" },
        ],
    },
];
