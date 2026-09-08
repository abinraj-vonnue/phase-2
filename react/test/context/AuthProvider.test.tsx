import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AuthProvider } from "../../src/context/AuthProvider";
import { useAuth } from "../../src/context/useAuth";

function AuthConsumer() {
    const { token, isAuthenticated, login, logout, user, loading } = useAuth();

    return (
        <div>
            <p data-testid="token">{token ?? "no-token"}</p>
            <p data-testid="user">{user ? JSON.stringify(user) : "no-user"}</p>
            <p data-testid="authenticated">
                {isAuthenticated ? "authenticated" : "unauthenticated"}
            </p>
            <p data-testid="loading">{loading ? "loading" : "loaded"}</p>
            <button onClick={() => login("test-token")}>Login</button>
            <button onClick={logout}>Logout</button>
        </div>
    );
}

describe("AuthProvider", () => {
    beforeEach(() => {
        localStorage.clear();
    });
    it("should start unauthenticated", async () => {
        render(
            <AuthProvider>
                <AuthConsumer />
            </AuthProvider>
        );
        expect(screen.getByTestId("token")).toHaveTextContent("no-token");
        expect(screen.getByTestId("authenticated")).toHaveTextContent(
            "unauthenticated"
        );
        expect(screen.getByTestId("loading")).toHaveTextContent("loaded");
        expect(screen.getByTestId("user")).toHaveTextContent("no-user");
    });
    it("should  authenticate  on login", async () => {
        const user = userEvent.setup();
        render(
            <AuthProvider>
                <AuthConsumer />
            </AuthProvider>
        );

        await user.click(screen.getByRole("button", { name: /login/i }));

        expect(screen.getByTestId("token").textContent).toBe("test-token");
        expect(screen.getByTestId("authenticated")).toHaveTextContent(
            "authenticated"
        );
        expect(localStorage.getItem("token")).toBe("test-token");
        expect(screen.getByTestId("user")).not.toHaveTextContent("no-user");
    });
    it("should logout user", async () => {
        const user = userEvent.setup();
        localStorage.setItem("token", "test-token");
        render(
            <AuthProvider>
                <AuthConsumer />
            </AuthProvider>
        );

        await user.click(screen.getByRole("button", { name: /logout/i }));

        expect(screen.getByTestId("token")).toHaveTextContent("no-token");
        expect(screen.getByTestId("authenticated")).toHaveTextContent(
            "unauthenticated"
        );
        expect(screen.getByTestId("user")).toHaveTextContent("no-user");
        expect(localStorage.getItem("token")).toBeNull();
    });
});
