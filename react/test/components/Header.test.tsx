import { render, screen } from "@testing-library/react";
import { Header } from "../../src/components/layout/Header";
import { AuthProvider } from "../../src/context/AuthProvider";

describe("Header", () => {
    it('should render Heading "FlowBase" ', () => {
        render(
            <AuthProvider>
                <Header title="Test" />
            </AuthProvider>
        );

        const heading = screen.getByRole("heading");
        expect(heading).toBeInTheDocument();
        expect(heading).toHaveTextContent(/FlowBase/i);
    });
});
