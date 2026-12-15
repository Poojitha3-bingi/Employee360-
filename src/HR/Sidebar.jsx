
import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/hr-dashboard", icon: "🏠" },
    { name: "Employees", path: "/employees", icon: "👥" },
    { name: "Documents", path: "/documents", icon: "📄" },
    { name: "Tasks", path: "/tasks", icon: "📋" },
    { name: "Onboarding", path: "/onboarding", icon: "🚀" },
    { name: "Exit Management", path: "/hr-exit-management", icon: "🚪" }
  ];

  return (
    <div className="sidebar">

      <div className="sidebar-logo">
        <h2>Employee360</h2>
        <p>Employee Management</p>
      </div>

      <div className="sidebar-menu">

        <p className="menu-heading">MAIN MENU</p>

        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={
              location.pathname === item.path
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >
            <span>{item.icon}</span>
            {item.name}
          </Link>
        ))}

      </div>

      <div className="sidebar-bottom">
        <Link to="/" className="sidebar-link">
          <span>🚪</span>
          Logout
        </Link>
      </div>

    </div>
  );
}

export default Sidebar;
