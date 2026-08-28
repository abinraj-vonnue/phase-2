import { Avatar } from "../ui/Avatar";
import "./Header.css";
interface HeaderProps {
    title: string;
}
export function Header({ title }: HeaderProps) {
    return (
        <header>
            <h1 className="header__title">{title}</h1>
            <Avatar src="https://i.pravatar.cc/50" />
        </header>
    );
}
