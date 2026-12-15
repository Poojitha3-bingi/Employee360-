
import { useEffect, useState } from "react";
import ManagerSidebar from "./ManagerSidebar";
import ManagerNavbar from "./ManagerNavbar";
import API from "../api/axios";
import "./ManagerTeam.css";
import "./ManagerLayout.css";

function ManagerTeam() {
  const [search, setSearch] = useState("");
  const [teamMembers, setTeamMembers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [projectTasks, setProjectTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch team members and project details
  const fetchTeamData = async () => {
    try {
      setLoading(true);
      setError("");

      const results = await Promise.allSettled([
        API.get("/employees/team"),
        API.get("/projects/team-projects"),
        API.get("/projects/team-project-tasks")
      ]);

      if (results[0].status === "fulfilled") {
        setTeamMembers(
          results[0].value.data.teamMembers || []
        );
      }

      if (results[1].status === "fulfilled") {
        setProjects(
          results[1].value.data.projects || []
        );
      }

      if (results[2].status === "fulfilled") {
        setProjectTasks(
          results[2].value.data.tasks ||
          results[2].value.data.projectTasks ||
          []
        );
      }

      if (results.every((result) => result.status === "rejected")) {
        setError("Unable to load team details.");
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to load team details."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeamData();
  }, []);

  // Find projects assigned to an employee
  const getEmployeeProjects = (employeeId) => {
    return projects.filter(
      (project) =>
        project.assignedTo?._id === employeeId ||
        project.assignedTo === employeeId
    );
  };

  // Calculate employee progress using project tasks
  const getEmployeeProgress = (employeeId) => {
    const employeeTasks = projectTasks.filter(
      (task) =>
        task.assignedTo?._id === employeeId ||
        task.assignedTo === employeeId
    );

    if (employeeTasks.length === 0) {
      return 0;
    }

    const completedTasks = employeeTasks.filter(
      (task) => task.status === "Completed"
    ).length;

    return Math.round(
      (completedTasks / employeeTasks.length) * 100
    );
  };

  const filteredMembers = teamMembers.filter((employee) => {
    const employeeProjects = getEmployeeProjects(employee._id);

    const projectNames = employeeProjects
      .map((project) => project.name)
      .join(" ");

    const searchText = search.toLowerCase();

    return (
      (employee.name || "").toLowerCase().includes(searchText) ||
      (employee.designation || "").toLowerCase().includes(searchText) ||
      (employee.department || "").toLowerCase().includes(searchText) ||
      projectNames.toLowerCase().includes(searchText)
    );
  });

  const activeEmployees = teamMembers.filter(
    (employee) => employee.status === "Active"
  ).length;

  const assignedProjects = new Set(
    projects.map((project) => project._id)
  ).size;

  return (
    <div className="manager-layout">
      <ManagerSidebar />

      <div className="manager-main">
        <ManagerNavbar />

        <div className="manager-team-page">

          {/* Page Heading */}
          <div className="manager-team-heading">
            <h1>Team Members</h1>
            <p>
              View your team members and monitor their work progress.
            </p>
          </div>

          {error && (
            <p className="manager-team-error">{error}</p>
          )}

          {/* Summary Cards */}
          <div className="manager-team-summary">

            <div className="manager-team-card">
              <h3>Total Team Members</h3>
              <h2>{teamMembers.length}</h2>
            </div>

            <div className="manager-team-card">
              <h3>Active Employees</h3>
              <h2>{activeEmployees}</h2>
            </div>

            <div className="manager-team-card">
              <h3>Assigned Projects</h3>
              <h2>{assignedProjects}</h2>
            </div>

          </div>

          {/* Employee Details */}
          <div className="manager-team-content">

            <div className="manager-team-top">
              <div>
                <h2>Employee Details</h2>
                <p>
                  View employees assigned to your team.
                </p>
              </div>

              <input
                type="text"
                placeholder="Search by name, role or project..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="manager-team-table-wrapper">
              <table className="manager-team-table">

                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Designation</th>
                    <th>Department</th>
                    <th>Assigned Project</th>
                    <th>Progress</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="6" className="manager-no-results">
                        Loading team members...
                      </td>
                    </tr>
                  ) : filteredMembers.length > 0 ? (
                    filteredMembers.map((employee) => {
                      const employeeProjects =
                        getEmployeeProjects(employee._id);

                      const progress =
                        getEmployeeProgress(employee._id);

                      return (
                        <tr key={employee._id}>
                          <td>
                            <div className="manager-employee-info">
                              <strong>{employee.name}</strong>
                              <span>{employee.email}</span>
                            </div>
                          </td>

                          <td>
                            {employee.designation || "Not assigned"}
                          </td>

                          <td>
                            {employee.department || "Not assigned"}
                          </td>

                          <td>
                            {employeeProjects.length > 0
                              ? employeeProjects
                                  .map((project) => project.name)
                                  .join(", ")
                              : "Not assigned"}
                          </td>

                          <td>
                            <div className="manager-team-progress">
                              <div className="manager-team-progress-bar">
                                <div
                                  className="manager-team-progress-fill"
                                  style={{
                                    width: `${progress}%`
                                  }}
                                ></div>
                              </div>

                              <span>{progress}%</span>
                            </div>
                          </td>

                          <td>
                            <span className="manager-employee-status">
                              {employee.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan="6"
                        className="manager-no-results"
                      >
                        No employees found.
                      </td>
                    </tr>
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

export default ManagerTeam;
