import { useAuth } from "../../context/useAuth";
import { Avatar } from "../ui/Avatar";
import { Logo } from "../ui/Logo";
import "./Header.css";
interface HeaderProps {
    title?: string;
}
export function Header({ title }: HeaderProps) {
    const { isAuthenticated } = useAuth();
    void title;
    return (
        <header className="top-header">
            <div className="logo-container">
                <Logo size="2.5em" />
                <h1 className="header__title">FlowBase</h1>
            </div>
            {isAuthenticated && <Avatar src="https://i.pravatar.cc/50" />}
        </header>
    );
}
