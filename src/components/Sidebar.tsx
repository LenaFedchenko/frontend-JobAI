import { NavLink } from "react-router"
import "../assets/css/Sidebar.scss"

type SidebarItem = {
    name: string
    image: string
    path: string
}

const sidebarItems: SidebarItem[] = [
    {
        name: "Dashboard",
        image: "dashboard.svg",
        path: "/dashboard",
    },
    {
        name: "Resume",
        image: "resume.svg",
        path: "/resumes",
    },
    {
        name: "Jobs",
        image: "jobs.svg",
        path: "/vacancies",
    },
    {
        name: "Applications",
        image: "applications.svg",
        path: "/applications",
    },
    {
        name: "Analytics",
        image: "analytics.svg",
        path: "/analytics",
    },
    {
        name: "AI Assistant",
        image: "ai.svg",
        path: "/assistant",
    },
    {
        name: "Notifications",
        image: "notif.svg",
        path: "/notifications",
    },
    {
        name: "Settings",
        image: "settings.svg",
        path: "/settings",
    },
]

function Sidebar() {
    return (
        <aside className="sidebar">

            <nav className="sidebar__nav">
                {sidebarItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            isActive
                                ? "sidebar__link sidebar__link--active"
                                : "sidebar__link"
                        }
                    >
                        <img
                            src={`/images/${item.image}`}
                            alt=""
                            className="sidebar__icon"
                        />

                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    )
}

export default Sidebar
