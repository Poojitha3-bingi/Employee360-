
import { Link, useLocation } from "react-router-dom";
import "./EmployeeSidebar.css";

function EmployeeSidebar() {
  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/employee-dashboard",
      icon: "🏠"
    },
    {
      name: "My Profile",
      path: "/employee-profile",
      icon: "👤"
    },
    {
      name: "My Documents",
      path: "/employee-documents",
      icon: "📄"
    },
    {
      name: "Onboarding Tasks",
      path: "/employee-tasks",
      icon: "📋"
    },
    {
      name: "Assigned Projects",
      path: "/employee-projects",
      icon: "📁"
    },
    {
      name: "Tools & Access",
      path: "/employee-tools",
      icon: "🛠️"
    },
    {
      name: "My Resignation",
      path: "/employee-resignation",
      icon: "📤"
    }
  ];

  return (
    <div className="employee-sidebar">

      {/* Logo */}
      <div className="employee-sidebar-logo">
        <h2>Employee360</h2>
        <p>Employee Portal</p>
      </div>

      {/* Menu Items */}
      <div className="employee-sidebar-menu">

        <p className="employee-menu-heading">
          MY WORKSPACE
        </p>

        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={
              location.pathname === item.path
                ? "employee-sidebar-link active"
                : "employee-sidebar-link"
            }
          >
            <span>{item.icon}</span>
            {item.name}
          </Link>
        ))}

      </div>

      {/* Logout */}
      <div className="employee-sidebar-bottom">
        <Link to="/" className="employee-sidebar-link">
          <span>🚪</span>
          Logout
        </Link>
      </div>

    </div>
  );
}

export default EmployeeSidebar;
