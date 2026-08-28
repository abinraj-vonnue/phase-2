import type { ReactNode } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import "./AppShell.css";

interface AppshellProps {
    children: ReactNode;
}
export function AppShell({ children }: AppshellProps) {
    return (
        <div className="app-shell">
            <Header title="Dashboard"></Header>
            <div className="app-shell__body">
                <Sidebar />
                <main className="app-shell__main">{children}</main>
            </div>
        </div>
    );
}
