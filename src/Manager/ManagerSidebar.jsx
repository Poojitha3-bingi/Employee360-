
import { Link, useLocation } from "react-router-dom";
import "./ManagerSidebar.css";

function ManagerSidebar() {
  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/manager-dashboard",
      icon: "🏠"
    },
    {
      name: "Team Members",
      path: "/manager-team",
      icon: "👥"
    },
    {
      name: "Team Projects",
      path: "/manager-projects",
      icon: "📁"
    },
    {
      name: "Access Approvals",
      path: "/manager-approvals",
      icon: "🔐"
    },
    {
      name: "Manage Resignations",
      path: "/manager-resignations",
      icon: "📤"
    }
  ];

  return (
    <div className="manager-sidebar">

      {/* Logo */}
      <div className="manager-sidebar-logo">
        <h2>Employee360</h2>
        <p>Manager Portal</p>
      </div>

      {/* Menu Items */}
      <div className="manager-sidebar-menu">

        <p className="manager-menu-heading">
          MANAGEMENT
        </p>

        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={
              location.pathname === item.path
                ? "manager-sidebar-link active"
                : "manager-sidebar-link"
            }
          >
            <span>{item.icon}</span>
            {item.name}
          </Link>
        ))}

      </div>

      {/* Logout */}
      <div className="manager-sidebar-bottom">
        <Link to="/" className="manager-sidebar-link">
          <span>🚪</span>
          Logout
        </Link>
      </div>

    </div>
  );
}

export default ManagerSidebar;
