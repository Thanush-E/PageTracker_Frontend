import { NavLink } from "react-router-dom";
import { LayoutDashboard, Search, BookOpen, BarChart3, Settings } from "lucide-react";

const links = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/analytics", icon: BarChart3, label: "Analytics" },
  { to: "/search", icon: Search, label: "Search" },
  { to: "/notes", icon: BookOpen, label: "Notes" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">🧠</div>
        <span className="sidebar-logo-text">LearningVault</span>
      </div>

      <div className="sidebar-section-label">Menu</div>
      <nav className="sidebar-nav">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              "sidebar-link" + (isActive ? " active" : "")
            }
          >
            <Icon size={17} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-section-label" style={{ marginBottom: 6 }}>Account</div>
        <nav className="sidebar-nav">
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              "sidebar-link" + (isActive ? " active" : "")
            }
          >
            <Settings size={17} />
            Settings
          </NavLink>
        </nav>
      </div>
    </aside>
  );
}
