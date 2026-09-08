import { render, screen } from "@testing-library/react";
import type { Project } from "../../src/types/project";
import { MemoryRouter, useLocation } from "react-router";
import { ProjectCard } from "../../src/components/project/ProjectCard";
import userEvent from "@testing-library/user-event";

function renderProject({
    projectInput = project,
    issueCount = 1,
}: { projectInput?: Project; issueCount?: number } = {}) {
    render(
        <MemoryRouter>
            <ProjectCard project={projectInput} issueCount={issueCount} />
        </MemoryRouter>
    );
}
function LocationDisplay() {
    const location = useLocation();
    return <div data-testid="location">{location.pathname}</div>;
}

const project: Project = {
    id: "1",
    name: "Project One",
    description: "First test project",
    status: "active",
    issueCount: 1,
};

describe("project card", () => {
    it("should render project details", () => {
        renderProject();

        expect(
            screen.getByRole("heading", { name: project.name })
        ).toBeInTheDocument();
        expect(screen.getByText(project.description)).toBeInTheDocument();
        expect(screen.getByText(project.status)).toBeInTheDocument();
    });
    it("should display correct issue coount", () => {
        renderProject({ issueCount: 10 });

        expect(
            screen.getByText("10", { selector: ".issue-count" })
        ).toBeInTheDocument();
    });
    it("should navigate to project when clicked", async () => {
        const user = userEvent.setup();

        render(
            <MemoryRouter initialEntries={["/projects"]}>
                <LocationDisplay />
                <ProjectCard project={project} issueCount={1} />
            </MemoryRouter>
        );

        await user.click(screen.getByRole("heading", { name: project.name }));

        expect(screen.getByTestId("location")).toHaveTextContent(
            `/projects/${project.id}`
        );
    });
});
