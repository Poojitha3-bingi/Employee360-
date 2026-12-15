
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ManagerSidebar from "./ManagerSidebar";
import ManagerNavbar from "./ManagerNavbar";
import API from "../api/axios";
import "./ManagerDashboard.css";
import "./ManagerLayout.css";

function ManagerDashboard() {
  const [teamMembers, setTeamMembers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [projectTasks, setProjectTasks] = useState([]);
  const [requests, setRequests] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const results = await Promise.allSettled([
        API.get("/employees/team"),
        API.get("/projects/team-projects"),
        API.get("/projects/team-project-tasks"),
        API.get("/tool-access/all-requests")
      ]);

      // Team Members
      if (results[0].status === "fulfilled") {
        setTeamMembers(
          results[0].value.data.teamMembers || []
        );
      }

      // Team Projects
      if (results[1].status === "fulfilled") {
        setProjects(
          results[1].value.data.projects || []
        );
      }

      // Team Project Tasks
      if (results[2].status === "fulfilled") {
        setProjectTasks(
          results[2].value.data.tasks ||
          results[2].value.data.projectTasks ||
          []
        );
      }

      // Tool Access Requests
      if (results[3].status === "fulfilled") {
        setRequests(
          results[3].value.data.requests || []
        );
      }

      if (results.every((result) => result.status === "rejected")) {
        setError("Unable to load dashboard data.");
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Approve or reject tool access request
  const updateRequestStatus = async (id, newStatus) => {
    try {
      await API.put(`/tool-access/review/${id}`, {
        status: newStatus
      });

      setRequests((previousRequests) =>
        previousRequests.map((request) =>
          request._id === id
            ? { ...request, status: newStatus }
            : request
        )
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to update access request."
      );
    }
  };

  // Pending access requests
  const pendingRequests = requests.filter(
    (request) => request.status === "Pending"
  );

  // Project summary
  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  const activeProjects = projects.filter(
    (project) => project.status === "In Progress"
  ).length;

  // Calculate project progress using completed tasks
  const getProjectProgress = (projectId) => {
    const tasks = projectTasks.filter(
      (task) =>
        task.project?._id === projectId ||
        task.project === projectId
    );

    if (tasks.length === 0) {
      return 0;
    }

    const completedTasks = tasks.filter(
      (task) => task.status === "Completed"
    ).length;

    return Math.round(
      (completedTasks / tasks.length) * 100
    );
  };

  return (
    <div className="manager-layout">
      <ManagerSidebar />

      <div className="manager-main">
        <ManagerNavbar />

        <div className="manager-dashboard-page">

          {/* Dashboard Heading */}
          <div className="manager-dashboard-heading">
            <h1>Manager Dashboard</h1>
            <p>
              Welcome back! Here's an overview of your team and projects.
            </p>
          </div>

          {error && (
            <p className="manager-dashboard-error">
              {error}
            </p>
          )}

          {loading ? (
            <p>Loading dashboard...</p>
          ) : (
            <>
              {/* Summary Cards */}
              <div className="manager-dashboard-cards">

                <div className="manager-dashboard-card">
                  <h3>Team Members</h3>
                  <h2>{teamMembers.length}</h2>
                  <p>Employees in your team</p>
                </div>

                <div className="manager-dashboard-card">
                  <h3>Active Projects</h3>
                  <h2>{activeProjects}</h2>
                  <p>Currently ongoing projects</p>
                </div>

                <div className="manager-dashboard-card">
                  <h3>Completed Projects</h3>
                  <h2>{completedProjects}</h2>
                  <p>Successfully completed</p>
                </div>

                <div className="manager-dashboard-card">
                  <h3>Pending Approvals</h3>
                  <h2>{pendingRequests.length}</h2>
                  <p>Access requests waiting for review</p>
                </div>

              </div>

              {/* Team Overview */}
              <section className="manager-dashboard-section">

                <div className="manager-dashboard-section-heading">
                  <div>
                    <h2>Team Overview</h2>
                    <p>
                      Monitor your team members and their work.
                    </p>
                  </div>

                  <Link to="/manager-team">
                    View All Members
                  </Link>
                </div>

                <div className="manager-dashboard-table-wrapper">
                  <table className="manager-dashboard-table">

                    <thead>
                      <tr>
                        <th>Employee</th>
                        <th>Designation</th>
                        <th>Assigned Project</th>
                        <th>Progress</th>
                      </tr>
                    </thead>

                    <tbody>
                      {teamMembers.map((employee) => {
                        const employeeProjects = projects.filter(
                          (project) =>
                            project.assignedTo?._id === employee._id ||
                            project.assignedTo === employee._id
                        );

                        const progress = employeeProjects.length
                          ? Math.round(
                              employeeProjects.reduce(
                                (total, project) =>
                                  total +
                                  getProjectProgress(project._id),
                                0
                              ) / employeeProjects.length
                            )
                          : 0;

                        return (
                          <tr key={employee._id}>
                            <td>{employee.name}</td>

                            <td>
                              {employee.designation || "Not assigned"}
                            </td>

                            <td>
                              {employeeProjects.length > 0
                                ? employeeProjects
                                    .map((project) => project.name)
                                    .join(", ")
                                : "Not assigned"}
                            </td>

                            <td>
                              <div className="manager-dashboard-progress">
                                <div className="manager-dashboard-progress-bar">
                                  <div
                                    className="manager-dashboard-progress-fill"
                                    style={{
                                      width: `${progress}%`
                                    }}
                                  ></div>
                                </div>

                                <span>{progress}%</span>
                              </div>
                            </td>
                          </tr>
                        );
                      })}

                      {teamMembers.length === 0 && (
                        <tr>
                          <td
                            colSpan="4"
                            className="manager-dashboard-empty"
                          >
                            No team members assigned yet.
                          </td>
                        </tr>
                      )}
                    </tbody>

                  </table>
                </div>

              </section>

              {/* Project Overview */}
              <section className="manager-dashboard-section">

                <div className="manager-dashboard-section-heading">
                  <div>
                    <h2>Project Overview</h2>
                    <p>
                      Check the progress of your team's projects.
                    </p>
                  </div>

                  <Link to="/manager-projects">
                    View All Projects
                  </Link>
                </div>

                <div className="manager-dashboard-project-list">

                  {projects.map((project) => {
                    const progress = getProjectProgress(project._id);

                    return (
                      <div
                        className="manager-dashboard-project"
                        key={project._id}
                      >

                        <div className="manager-dashboard-project-top">
                          <h3>{project.name}</h3>

                          <span
                            className={
                              project.status === "Completed"
                                ? "manager-project-status completed"
                                : "manager-project-status progress"
                            }
                          >
                            {project.status}
                          </span>
                        </div>

                        <div className="manager-dashboard-project-progress">
                          <div>
                            <span>Progress</span>
                            <strong>{progress}%</strong>
                          </div>

                          <div className="manager-dashboard-progress-bar">
                            <div
                              className="manager-dashboard-progress-fill"
                              style={{
                                width: `${progress}%`
                              }}
                            ></div>
                          </div>
                        </div>

                      </div>
                    );
                  })}

                  {projects.length === 0 && (
                    <p>No projects assigned to your team yet.</p>
                  )}

                </div>

              </section>

              {/* Pending Access Requests */}
              <section className="manager-dashboard-section">

                <div className="manager-dashboard-section-heading">
                  <div>
                    <h2>Pending Access Requests</h2>
                    <p>
                      Review employee requests for company tools.
                    </p>
                  </div>

                  <Link to="/manager-approvals">
                    View All Requests
                  </Link>
                </div>

                <div className="manager-dashboard-table-wrapper">
                  <table className="manager-dashboard-table">

                    <thead>
                      <tr>
                        <th>Employee</th>
                        <th>Requested Tool</th>
                        <th>Reason</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {pendingRequests.map((request) => (
                        <tr key={request._id}>

                          <td>
                            {request.employee?.name || "Employee"}
                          </td>

                          <td>
                            {request.tool?.name || "Tool"}
                          </td>

                          <td>{request.reason}</td>

                          <td>
                            <span className="manager-dashboard-pending">
                              {request.status}
                            </span>
                          </td>

                          <td>
                            <div className="manager-dashboard-actions">

                              <button
                                className="manager-dashboard-approve"
                                onClick={() =>
                                  updateRequestStatus(
                                    request._id,
                                    "Approved"
                                  )
                                }
                              >
                                Approve
                              </button>

                              <button
                                className="manager-dashboard-reject"
                                onClick={() =>
                                  updateRequestStatus(
                                    request._id,
                                    "Rejected"
                                  )
                                }
                              >
                                Reject
                              </button>

                            </div>
                          </td>

                        </tr>
                      ))}

                      {pendingRequests.length === 0 && (
                        <tr>
                          <td
                            colSpan="5"
                            className="manager-dashboard-empty"
                          >
                            No pending access requests.
                          </td>
                        </tr>
                      )}
                    </tbody>

                  </table>
                </div>

              </section>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default ManagerDashboard;
