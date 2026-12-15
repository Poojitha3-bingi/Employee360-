
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Landingpage from "./Landingpage";
import Login from "./Login.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

import HRDashboard from "./HR/HRDashboard.jsx";
import ManageEmployees from "./HR/ManageEmployees.jsx";
import Documents from "./HR/Documents.jsx";
import Tasks from "./HR/Tasks.jsx";
import Onboarding from "./HR/Onboarding.jsx";
import HRExitManagement from "./HR/HRExitManagement.jsx";

import EmployeeDashboard from "./Employee/employeeDashboard.jsx";
import EmployeeProfile from "./Employee/EmployeeProfile.jsx";
import EmployeeDocuments from "./Employee/EmployeeDocuments.jsx";
import EmployeeTasks from "./Employee/EmployeeTasks.jsx";
import EmployeeProjects from "./Employee/EmployeeProjects.jsx";
import EmployeeTools from "./Employee/EmployeeTools.jsx";
import EmployeeResignation from "./Employee/EmployeeResignation.jsx";

import ManagerDashboard from "./Manager/ManagerDashboard.jsx";
import ManagerTeam from "./Manager/ManagerTeam.jsx";
import ManagerProjects from "./Manager/ManagerProjects.jsx";
import ManagerApprovals from "./Manager/ManagerApprovals.jsx";
import ManageResignations from "./Manager/ManageResignations.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Landingpage />} />
        <Route path="/login" element={<Login />} />

        {/* HR Portal */}
        <Route path="/hr-dashboard" element={
          <ProtectedRoute allowedRoles={["HR"]}>
            <HRDashboard />
          </ProtectedRoute>
        } />

        <Route path="/employees" element={
          <ProtectedRoute allowedRoles={["HR"]}>
            <ManageEmployees />
          </ProtectedRoute>
        } />

        <Route path="/hr-employees" element={
          <ProtectedRoute allowedRoles={["HR"]}>
            <ManageEmployees />
          </ProtectedRoute>
        } />

        <Route path="/documents" element={
          <ProtectedRoute allowedRoles={["HR"]}>
            <Documents />
          </ProtectedRoute>
        } />

        <Route path="/tasks" element={
          <ProtectedRoute allowedRoles={["HR"]}>
            <Tasks />
          </ProtectedRoute>
        } />

        <Route path="/onboarding" element={
          <ProtectedRoute allowedRoles={["HR"]}>
            <Onboarding />
          </ProtectedRoute>
        } />

        <Route path="/hr-exit-management" element={
          <ProtectedRoute allowedRoles={["HR"]}>
            <HRExitManagement />
          </ProtectedRoute>
        } />

        {/* Employee Portal */}
        <Route path="/employee-dashboard" element={
          <ProtectedRoute allowedRoles={["Employee"]}>
            <EmployeeDashboard />
          </ProtectedRoute>
        } />

        <Route path="/employee-profile" element={
          <ProtectedRoute allowedRoles={["Employee"]}>
            <EmployeeProfile />
          </ProtectedRoute>
        } />

        <Route path="/employee-documents" element={
          <ProtectedRoute allowedRoles={["Employee"]}>
            <EmployeeDocuments />
          </ProtectedRoute>
        } />

        <Route path="/employee-tasks" element={
          <ProtectedRoute allowedRoles={["Employee"]}>
            <EmployeeTasks />
          </ProtectedRoute>
        } />

        <Route path="/employee-projects" element={
          <ProtectedRoute allowedRoles={["Employee"]}>
            <EmployeeProjects />
          </ProtectedRoute>
        } />

        <Route path="/employee-tools" element={
          <ProtectedRoute allowedRoles={["Employee"]}>
            <EmployeeTools />
          </ProtectedRoute>
        } />

        <Route path="/employee-resignation" element={
          <ProtectedRoute allowedRoles={["Employee"]}>
            <EmployeeResignation />
          </ProtectedRoute>
        } />

        {/* Manager Portal */}
        <Route path="/manager-dashboard" element={
          <ProtectedRoute allowedRoles={["Manager"]}>
            <ManagerDashboard />
          </ProtectedRoute>
        } />

        <Route path="/manager-team" element={
          <ProtectedRoute allowedRoles={["Manager"]}>
            <ManagerTeam />
          </ProtectedRoute>
        } />

        <Route path="/manager-projects" element={
          <ProtectedRoute allowedRoles={["Manager"]}>
            <ManagerProjects />
          </ProtectedRoute>
        } />

        <Route path="/manager-approvals" element={
          <ProtectedRoute allowedRoles={["Manager"]}>
            <ManagerApprovals />
          </ProtectedRoute>
        } />

        <Route path="/manager-resignations" element={
          <ProtectedRoute allowedRoles={["Manager"]}>
            <ManageResignations />
          </ProtectedRoute>
        } />

        {/* Unknown URLs */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
