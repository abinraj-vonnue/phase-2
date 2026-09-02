import { NavLink } from "react-router";
import {
    House,
    Folder,
    type LucideIcon,
    CircleAlert,
    UserRound,
} from "lucide-react";
import "./Sidebar.css";
type NavItems = {
    item: string;
    to: string;
    Icon?: LucideIcon;
};
const navItems: NavItems[] = [
    {
        item: "Home",
        to: "/",
        Icon: House,
    },
    {
        item: "Projects",
        to: "/projects",
        Icon: Folder,
    },
    {
        item: "Issues",
        to: "/issues",
        Icon: CircleAlert,
    },
    {
        item: "Profile",
        to: "/profile",
        Icon: UserRound,
    },
];
export function Sidebar() {
    return (
        <aside className="sidebar" aria-label="Main Navigation">
            <nav className="sidebar__nav">
                <ul>
                    {navItems.map(({ item, to, Icon }) => (
                        <NavLink
                            className="sidebar__link"
                            key={item}
                            to={to}
                            end
                        >
                            {Icon && <Icon size={20} />}
                            <span>{item}</span>
                        </NavLink>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}
