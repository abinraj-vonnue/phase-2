import { render, screen } from "@testing-library/react";
import { ProtectedRoute } from "../../src/components/auth/ProtectedRoute";
import { MemoryRouter, Route, Routes, useLocation } from "react-router";

const mockUseAuth = vi.fn();
vi.mock("../../src/context/useAuth", () => ({
    useAuth: () => mockUseAuth(),
}));

function LocationDisplay() {
    const location = useLocation();
    return <h1 data-testid="location">{location.pathname}</h1>;
}
describe("protected Route", () => {
    it("should show loading state while authenitcation is loading", () => {
        mockUseAuth.mockReturnValue({
            isAuthenticated: false,
            loading: true,
        });
        render(<ProtectedRoute />);
        expect(screen.getByText(/loading/i)).toBeInTheDocument();
    });
    it("should redirect to login if not authenticated", () => {
        mockUseAuth.mockReturnValue({
            isAuthenticated: false,
            loading: false,
        });
        render(
            <MemoryRouter initialEntries={["/dashboard"]}>
                <Routes>
                    <Route element={<ProtectedRoute />}>
                        <Route path="/dashboard" element={<h1>Dashboard</h1>} />
                    </Route>
                    <Route path="/login" element={<LocationDisplay />} />
                </Routes>
            </MemoryRouter>
        );
        expect(screen.getByTestId("location").textContent).toBe("/login");
    });
    it("should load the desired page if authenticated", () => {
        mockUseAuth.mockReturnValue({
            isAuthenticated: true,
            loading: false,
        });
        render(
            <MemoryRouter initialEntries={["/dashboard"]}>
                <Routes>
                    <Route element={<ProtectedRoute />}>
                        <Route path="/dashboard" element={<h1>Dashboard</h1>} />
                    </Route>
                    <Route path="/login" element={<LocationDisplay />} />
                </Routes>
            </MemoryRouter>
        );
        expect(
            screen.getByRole("heading", { name: /dashboard/i })
        ).toBeInTheDocument();
    });
});
