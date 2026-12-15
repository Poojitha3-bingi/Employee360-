
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  FileText,
  ClipboardList,
  UserPlus,
  DoorOpen,
} from "lucide-react";

import "./Sidebar.css";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/hr-dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Employees",
      path: "/employees",
      icon: Users,
    },
    {
      name: "Documents",
      path: "/documents",
      icon: FileText,
    },
    {
      name: "Tasks",
      path: "/tasks",
      icon: ClipboardList,
    },
    {
      name: "Onboarding",
      path: "/onboarding",
      icon: UserPlus,
    },
    {
      name: "Exit Management",
      path: "/hr-exit-management",
      icon: DoorOpen,
    },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>Employee360</h2>
        <p>Employee Management</p>
      </div>

      <nav className="sidebar-menu">
        <p className="menu-heading">MAIN MENU</p>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar-link ${isActive ? "active" : ""}`}
            >
              <Icon
                size={19}
                strokeWidth={1.8}
                className="sidebar-icon"
              />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <Link to="/" className="sidebar-link">
          <DoorOpen size={19} strokeWidth={1.8} className="sidebar-icon" />
          <span>Logout</span>
        </Link>
      </div>
    </aside>
  );
}

export default Sidebar;
