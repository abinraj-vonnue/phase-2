import { Header } from "./Header";
import { Outlet } from "react-router";
import { Sidebar } from "./Sidebar";
import "./AppShell.css";

export function AppShell() {
    return (
        <div className="app-shell">
            <Header title="Project  Management"></Header>
            <div className="app-shell__body">
                <Sidebar />
                <main className="app-shell__main">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
