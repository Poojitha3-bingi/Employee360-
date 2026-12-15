
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar.jsx";
import Navbar from "./Navbar.jsx";
import API from "../api/axios";
import "./Onboarding.css";

function Onboarding() {
  const [employees, setEmployees] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOnboardingData();
  }, []);

  // Fetch employees and onboarding tasks
  const fetchOnboardingData = async () => {
    try {
      setLoading(true);
      setError("");

      const [employeeResponse, taskResponse] = await Promise.all([
        API.get("/employees/all"),
        API.get("/onboarding-tasks/all")
      ]);

      setEmployees(employeeResponse.data.employees || []);
      setTasks(taskResponse.data.tasks || []);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load onboarding information."
      );
    } finally {
      setLoading(false);
    }
  };

  // Get tasks assigned to a particular employee
  const getEmployeeTasks = (employeeId) => {
    return tasks.filter((task) => {
      const assignedEmployee =
        task.assignedTo?._id || task.assignedTo;

      return (
        assignedEmployee?.toString() === employeeId?.toString()
      );
    });
  };

  // Count completed tasks
  const getCompletedTasks = (employeeId) => {
    return getEmployeeTasks(employeeId).filter(
      (task) => task.status === "Completed"
    ).length;
  };

  // Calculate employee onboarding status
  const getStatus = (completed, total) => {
    if (total === 0 || completed === 0) {
      return "Not Started";
    }

    if (completed === total) {
      return "Completed";
    }

    return "In Progress";
  };

  // Calculate progress percentage
  const getProgress = (completed, total) => {
    if (total === 0) return 0;

    return Math.round((completed / total) * 100);
  };

  // Format joining date
  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  // Display only active employees
  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  );

  // Calculate onboarding details for each employee
  const onboardingEmployees = activeEmployees.map((employee) => {
    const employeeTasks = getEmployeeTasks(employee._id);
    const completedTasks = getCompletedTasks(employee._id);

    return {
      ...employee,
      totalTasks: employeeTasks.length,
      completedTasks
    };
  });

  // Summary calculations
  const totalEmployees = onboardingEmployees.length;

  const completedEmployees = onboardingEmployees.filter(
    (employee) =>
      employee.totalTasks > 0 &&
      employee.completedTasks === employee.totalTasks
  ).length;

  const inProgressEmployees = onboardingEmployees.filter(
    (employee) =>
      employee.completedTasks > 0 &&
      employee.completedTasks < employee.totalTasks
  ).length;

  const notStartedEmployees = onboardingEmployees.filter(
    (employee) =>
      employee.totalTasks === 0 ||
      employee.completedTasks === 0
  ).length;

  return (
    <div className="hr-layout">

      <Sidebar />

      <div className="hr-main">

        <Navbar
          title="Onboarding Progress"
          subtitle="Track the onboarding journey of new employees."
        />

        <div className="onboarding-content">

          <div className="onboarding-heading">
            <h2>Employee Onboarding Overview</h2>
            <p>
              Monitor onboarding completion across the organization.
            </p>
          </div>

          {error && (
            <div className="onboarding-error">
              {error}
            </div>
          )}

          {/* Onboarding Statistics */}

          <div className="onboarding-stats">

            <div className="onboarding-stat-card">
              <h4>Total New Joiners</h4>
              <h2>{loading ? "..." : totalEmployees}</h2>
            </div>

            <div className="onboarding-stat-card">
              <h4>Completed</h4>
              <h2>{loading ? "..." : completedEmployees}</h2>
            </div>

            <div className="onboarding-stat-card">
              <h4>In Progress</h4>
              <h2>{loading ? "..." : inProgressEmployees}</h2>
            </div>

            <div className="onboarding-stat-card">
              <h4>Not Started</h4>
              <h2>{loading ? "..." : notStartedEmployees}</h2>
            </div>

          </div>

          {/* Employee Onboarding Table */}

          <div className="onboarding-list-card">

            <div className="onboarding-list-heading">
              <h3>Employee Onboarding Status</h3>
              <p>Track individual employee progress.</p>
            </div>

            <div className="onboarding-table-wrapper">

              <table className="onboarding-table">

                <thead>
                  <tr>
                    <th>Employee Name</th>
                    <th>Department</th>
                    <th>Joining Date</th>
                    <th>Tasks Completed</th>
                    <th>Progress</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  {loading ? (
                    <tr>
                      <td colSpan="6" className="no-onboarding">
                        Loading onboarding information...
                      </td>
                    </tr>
                  ) : onboardingEmployees.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="no-onboarding">
                        No employees found.
                      </td>
                    </tr>
                  ) : (
                    onboardingEmployees.map((employee) => {

                      const progress = getProgress(
                        employee.completedTasks,
                        employee.totalTasks
                      );

                      const status = getStatus(
                        employee.completedTasks,
                        employee.totalTasks
                      );

                      const department =
                        employee.employeeProfile?.department ||
                        "Not assigned";

                      const joiningDate =
                        employee.employeeProfile?.dateOfJoining;

                      return (
                        <tr key={employee._id}>

                          <td>{employee.name}</td>

                          <td>{department}</td>

                          <td>{formatDate(joiningDate)}</td>

                          <td>
                            {employee.completedTasks}/
                            {employee.totalTasks}
                          </td>

                          <td>

                            <div className="progress-container">

                              <div className="progress-bar">
                                <div
                                  className="progress-fill"
                                  style={{
                                    width: `${progress}%`
                                  }}
                                ></div>
                              </div>

                              <span>{progress}%</span>

                            </div>

                          </td>

                          <td>
                            <span
                              className={`onboarding-status ${status
                                .toLowerCase()
                                .replace(" ", "-")}`}
                            >
                              {status}
                            </span>
                          </td>

                        </tr>
                      );
                    })
                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Onboarding;
