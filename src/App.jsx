
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

// Public Components
import Landingpage from "./Landingpage";
import Login from "./Login.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

// HR Components
import HRLayout from "./HR/HRLayout.jsx";
import HRDashboard from "./HR/HRDashboard.jsx";
import ManageEmployees from "./HR/ManageEmployees.jsx";
import Documents from "./HR/Documents.jsx";
import Tasks from "./HR/Tasks.jsx";
import Onboarding from "./HR/Onboarding.jsx";
import HRExitManagement from "./HR/HRExitManagement.jsx";

// Employee Components
import EmployeeDashboard from "./Employee/employeeDashboard.jsx";
import EmployeeProfile from "./Employee/EmployeeProfile.jsx";
import EmployeeDocuments from "./Employee/EmployeeDocuments.jsx";
import EmployeeTasks from "./Employee/EmployeeTasks.jsx";
import EmployeeProjects from "./Employee/EmployeeProjects.jsx";
import EmployeeTools from "./Employee/EmployeeTools.jsx";
import EmployeeResignation from "./Employee/EmployeeResignation.jsx";

// Manager Components
import ManagerDashboard from "./Manager/ManagerDashboard.jsx";
import ManagerTeam from "./Manager/ManagerTeam.jsx";
import ManagerProjects from "./Manager/ManagerProjects.jsx";
import ManagerApprovals from "./Manager/ManagerApprovals.jsx";
import ManageResignations from "./Manager/ManageResignations.jsx";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =================================
            PUBLIC PAGES
        ================================= */}

        <Route path="/" element={<Landingpage />} />

        <Route path="/login" element={<Login />} />


        {/* =================================
            HR PORTAL
            All HR pages share HRLayout
        ================================= */}

        <Route
          element={
            <ProtectedRoute allowedRoles={["HR"]}>
              <HRLayout />
            </ProtectedRoute>
          }
        >

          {/* HR Dashboard */}
          <Route
            path="/hr-dashboard"
            element={<HRDashboard />}
          />

          {/* Manage Employees */}
          <Route
            path="/employees"
            element={<ManageEmployees />}
          />

          {/* Alternative Employee Route */}
          <Route
            path="/hr-employees"
            element={<ManageEmployees />}
          />

          {/* Documents */}
          <Route
            path="/documents"
            element={<Documents />}
          />

          {/* Tasks */}
          <Route
            path="/tasks"
            element={<Tasks />}
          />

          {/* Onboarding */}
          <Route
            path="/onboarding"
            element={<Onboarding />}
          />

          {/* Exit Management */}
          <Route
            path="/hr-exit-management"
            element={<HRExitManagement />}
          />

        </Route>


        {/* =================================
            EMPLOYEE PORTAL
        ================================= */}

        <Route
          path="/employee-dashboard"
          element={
            <ProtectedRoute allowedRoles={["Employee"]}>
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employee-profile"
          element={
            <ProtectedRoute allowedRoles={["Employee"]}>
              <EmployeeProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employee-documents"
          element={
            <ProtectedRoute allowedRoles={["Employee"]}>
              <EmployeeDocuments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employee-tasks"
          element={
            <ProtectedRoute allowedRoles={["Employee"]}>
              <EmployeeTasks />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employee-projects"
          element={
            <ProtectedRoute allowedRoles={["Employee"]}>
              <EmployeeProjects />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employee-tools"
          element={
            <ProtectedRoute allowedRoles={["Employee"]}>
              <EmployeeTools />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employee-resignation"
          element={
            <ProtectedRoute allowedRoles={["Employee"]}>
              <EmployeeResignation />
            </ProtectedRoute>
          }
        />


        {/* =================================
            MANAGER PORTAL
        ================================= */}

        <Route
          path="/manager-dashboard"
          element={
            <ProtectedRoute allowedRoles={["Manager"]}>
              <ManagerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manager-team"
          element={
            <ProtectedRoute allowedRoles={["Manager"]}>
              <ManagerTeam />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manager-projects"
          element={
            <ProtectedRoute allowedRoles={["Manager"]}>
              <ManagerProjects />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manager-approvals"
          element={
            <ProtectedRoute allowedRoles={["Manager"]}>
              <ManagerApprovals />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manager-resignations"
          element={
            <ProtectedRoute allowedRoles={["Manager"]}>
              <ManageResignations />
            </ProtectedRoute>
          }
        />


        {/* =================================
            UNKNOWN URL
        ================================= */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
