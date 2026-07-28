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
        image: "dashboard.png",
        path: "/dashboard",
    },
    {
        name: "Resume",
        image: "resume.png",
        path: "/resumes",
    },
    {
        name: "Jobs",
        image: "jobs.png",
        path: "/vacancies",
    },
    {
        name: "Applications",
        image: "applications.png",
        path: "/applications",
    },
    {
        name: "Analytics",
        image: "analytics.png",
        path: "/analytics",
    },
    {
        name: "AI Assistant",
        image: "ai.png",
        path: "/assistant",
    },
    {
        name: "Notifications",
        image: "notif.png",
        path: "/notifications",
    },
    {
        name: "Settings",
        image: "settings.png",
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