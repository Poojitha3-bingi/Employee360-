
import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {
  const location = useLocation();

  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  const savedUser =
    localStorage.getItem("user") ||
    sessionStorage.getItem("user");

  // Check login
  if (!token || !savedUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  let user;

  try {
    user = JSON.parse(savedUser);
  } catch (error) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    return <Navigate to="/login" replace />;
  }

  // Check user role
  if (!allowedRoles.includes(user.role)) {
    const dashboardRoutes = {
      HR: "/hr-dashboard",
      Manager: "/manager-dashboard",
      Employee: "/employee-dashboard"
    };

    return (
      <Navigate
        to={dashboardRoutes[user.role] || "/login"}
        replace
      />
    );
  }

  return children;
}

export default ProtectedRoute;
