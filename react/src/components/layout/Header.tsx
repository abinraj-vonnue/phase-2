import { Avatar } from "../ui/Avatar";
import { Logo } from "../ui/Logo";
import "./Header.css";
interface HeaderProps {
    title?: string;
}
export function Header({ title }: HeaderProps) {
    void title;
    return (
        <header className="top-header">
            <div className="logo-container">
                <Logo size="2.5em" />
                <h1 className="header__title">FlowBase</h1>
            </div>
            <Avatar src="https://i.pravatar.cc/50" />
        </header>
    );
}
