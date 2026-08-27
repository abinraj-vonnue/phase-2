import type { ReactNode } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

interface AppshellProps {
    children: ReactNode;
}
export function AppShell({ children }: AppshellProps) {
    return (
        <>
            <div>
                <Header title="Dashboard"></Header>
            </div>
            <div>
                <Sidebar />
                <main>{children}</main>
            </div>
        </>
    );
}
