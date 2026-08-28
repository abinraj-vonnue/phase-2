import "./Sidebar.css";
const navigationItems = ["Projects", "Issues"];
export function Sidebar() {
    return (
        <aside className="sidebar" aria-label="Main Navigation">
            <nav className="sidebar__nav">
                <ul>
                    {navigationItems.map((item) => (
                        <li key={item}>
                            <a className="sidebar__link" href="#">
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}
