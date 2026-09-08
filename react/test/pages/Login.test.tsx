import { render, screen } from "@testing-library/react";
import { Login } from "../../src/pages/Login";
import { AuthProvider } from "../../src/context/AuthProvider";
import { MemoryRouter, Route, Routes, useLocation } from "react-router";
import { server } from "../mocks/server";
import { http, HttpResponse } from "msw";
import userEvent from "@testing-library/user-event";

function renderLogin() {
    return render(
        <MemoryRouter initialEntries={["/login"]}>
            <AuthProvider>
                <LocationDisplay />
                <Routes>
                    <Route element={<Login />} path="/login" />
                    <Route element={<h1>test</h1>} path="/" />
                </Routes>
            </AuthProvider>
        </MemoryRouter>
    );
}
function LocationDisplay() {
    const location = useLocation();
    return <div data-testid="location">{location.pathname}</div>;
}

describe("Login", () => {
    it("Login Successfully ", async () => {
        const user = userEvent.setup();

        renderLogin();

        await user.type(screen.getByLabelText("Email"), "abin@example.com");
        await user.type(screen.getByLabelText("Password"), "abin@123");
        await user.click(screen.getByRole("button", { name: "Login" }));

        const location = await screen.findByTestId("location");

        expect(localStorage.getItem("token")).toBe("test-token");
        expect(location.textContent).toBe("/");
    });
    it("should handle login failure", async () => {
        server.use(
            http.post(
                `${import.meta.env.VITE_BACKEND_URL}/api/auth/login`,
                async () => {
                    return HttpResponse.json(
                        {
                            message: "Invalid credentials",
                        },
                        {
                            status: 401,
                        }
                    );
                }
            )
        );
        const user = userEvent.setup();

        renderLogin();

        await user.type(screen.getByLabelText("Email"), "abin@example.com");
        await user.type(screen.getByLabelText("Password"), "abin@123");
        await user.click(screen.getByRole("button", { name: "Login" }));

        expect(await screen.findByRole("alert")).toHaveTextContent("Invalid");
        expect(await screen.getByTestId("location").textContent).toBe("/login");
    });
});
