
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EmployeeSidebar from "./EmployeeSidebar.jsx";
import EmployeeNavbar from "./EmployeeNavbar.jsx";
import API from "../api/axios";
import "./EmployeeDashboard.css";
import "./EmployeeLayout.css";

function EmployeeDashboard() {
  const [employee, setEmployee] = useState({});
  const [tasks, setTasks] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const storedUser = JSON.parse(
          localStorage.getItem("user") || "{}"
        );

        setEmployee({
          name: storedUser.name || "Employee",
          id: storedUser.id || storedUser._id || "",
          email: storedUser.email || ""
        });

        const results = await Promise.allSettled([
          API.get("/employee-profile/my-profile"),
          API.get("/onboarding-tasks/my-tasks"),
          API.get("/employee-documents/my-documents"),
          API.get("/projects/my-projects"),
          API.get("/tool-access/my-requests")
        ]);

        // Employee Profile
        if (results[0].status === "fulfilled") {
          const profile = results[0].value.data.profile;

          if (profile) {
            setEmployee((previous) => ({
              ...previous,
              name: profile.user?.name || previous.name,
              id: profile.user?._id || previous.id,
              department: profile.department || "Not Assigned",
              designation: profile.designation || "Not Assigned",
              joiningDate: profile.dateOfJoining
                ? new Date(profile.dateOfJoining).toLocaleDateString(
                    "en-IN",
                    {
                      day: "numeric",
                      month: "long",
                      year: "numeric"
                    }
                  )
                : "Not Updated"
            }));
          }
        }

        // Onboarding Tasks
        if (results[1].status === "fulfilled") {
          setTasks(results[1].value.data.tasks || []);
        }

        // Employee Documents
        if (results[2].status === "fulfilled") {
          setDocuments(results[2].value.data.documents || []);
        }

        // Assigned Projects
        if (results[3].status === "fulfilled") {
          setProjects(results[3].value.data.projects || []);
        }

        // Tool Access Requests
        if (results[4].status === "fulfilled") {
          setTools(results[4].value.data.requests || []);
        }

      } catch (error) {
        console.error("Dashboard loading error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const onboardingProgress = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  const submittedDocuments = documents.length;

  const activeProjects = projects.filter(
    (project) => project.status === "In Progress"
  ).length;

  const pendingTools = tools.filter(
    (tool) => tool.status === "Pending"
  ).length;

  const employeeName = employee.name || "Employee";

  if (loading) {
    return (
      <div className="employee-layout">
        <EmployeeSidebar />
        <div className="employee-main">
          <EmployeeNavbar />
          <div className="employee-dashboard-page">
            <p>Loading your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="employee-layout">
      <EmployeeSidebar />

      <div className="employee-main">
        <EmployeeNavbar />

        <div className="employee-dashboard-page">

          {/* Welcome Section */}
          <div className="employee-dashboard-welcome">
            <div>
              <h1>Welcome back, {employeeName}!</h1>
              <p>
                Here's an overview of your onboarding and work activities.
              </p>
            </div>

            <Link
              to="/employee-profile"
              className="employee-dashboard-profile-link"
            >
              View My Profile
            </Link>
          </div>

          {/* Employee Information */}
          <div className="employee-dashboard-profile-card">
            <div className="employee-dashboard-avatar">
              {employeeName.charAt(0).toUpperCase()}
            </div>

            <div className="employee-dashboard-profile-info">
              <h2>{employeeName}</h2>
              <p>{employee.designation || "Employee"}</p>
            </div>

            <div className="employee-dashboard-profile-detail">
              <span>Employee ID</span>
              <strong>
                {employee.id
                  ? employee.id.slice(-6).toUpperCase()
                  : "Not Available"}
              </strong>
            </div>

            <div className="employee-dashboard-profile-detail">
              <span>Department</span>
              <strong>{employee.department || "Not Updated"}</strong>
            </div>

            <div className="employee-dashboard-profile-detail">
              <span>Joining Date</span>
              <strong>{employee.joiningDate || "Not Updated"}</strong>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="employee-dashboard-summary">

            <div className="employee-dashboard-card">
              <h3>Onboarding Progress</h3>
              <h2>{onboardingProgress}%</h2>
              <p>Overall task completion</p>
            </div>

            <div className="employee-dashboard-card">
              <h3>Pending Tasks</h3>
              <h2>{pendingTasks}</h2>
              <p>Tasks waiting for completion</p>
            </div>

            <div className="employee-dashboard-card">
              <h3>Documents Submitted</h3>
              <h2>{submittedDocuments}</h2>
              <p>Documents submitted for review</p>
            </div>

            <div className="employee-dashboard-card">
              <h3>Active Projects</h3>
              <h2>{activeProjects}</h2>
              <p>Projects assigned to you</p>
            </div>

          </div>

          {/* Onboarding Progress */}
          <section className="employee-dashboard-section">
            <div className="employee-dashboard-section-heading">
              <div>
                <h2>Onboarding Overview</h2>
                <p>Track your onboarding task completion.</p>
              </div>

              <Link to="/employee-tasks">
                View All Tasks
              </Link>
            </div>

            <div className="employee-dashboard-onboarding">
              <div className="employee-dashboard-onboarding-info">
                <strong>{onboardingProgress}% Completed</strong>
                <span>
                  {completedTasks} of {tasks.length} tasks completed
                </span>
              </div>

              <div className="employee-dashboard-progress-bar">
                <div
                  className="employee-dashboard-progress-fill"
                  style={{ width: `${onboardingProgress}%` }}
                ></div>
              </div>
            </div>
          </section>

          {/* Tasks and Documents */}
          <div className="employee-dashboard-two-columns">

            {/* Onboarding Tasks */}
            <section className="employee-dashboard-section">
              <div className="employee-dashboard-section-heading">
                <div>
                  <h2>My Onboarding Tasks</h2>
                  <p>Your assigned onboarding activities.</p>
                </div>

                <Link to="/employee-tasks">
                  View All
                </Link>
              </div>

              <div className="employee-dashboard-list">
                {tasks.length === 0 ? (
                  <p>No onboarding tasks assigned yet.</p>
                ) : (
                  tasks.slice(0, 5).map((task) => (
                    <div
                      className="employee-dashboard-list-item"
                      key={task._id}
                    >
                      <span>{task.title}</span>

                      <span
                        className={`employee-dashboard-status ${task.status.toLowerCase().replace(" ", "-")}`}
                      >
                        {task.status}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* Documents */}
            <section className="employee-dashboard-section">
              <div className="employee-dashboard-section-heading">
                <div>
                  <h2>My Documents</h2>
                  <p>Check your document verification status.</p>
                </div>

                <Link to="/employee-documents">
                  View All
                </Link>
              </div>

              <div className="employee-dashboard-list">
                {documents.length === 0 ? (
                  <p>No documents uploaded yet.</p>
                ) : (
                  documents.slice(0, 5).map((document) => (
                    <div
                      className="employee-dashboard-list-item"
                      key={document._id}
                    >
                      <span>{document.documentType}</span>

                      <span
                        className={`employee-dashboard-status ${document.status.toLowerCase().replace(" ", "-")}`}
                      >
                        {document.status}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </section>

          </div>

          {/* Assigned Projects */}
          <section className="employee-dashboard-section">

            <div className="employee-dashboard-section-heading">
              <div>
                <h2>Assigned Projects</h2>
                <p>Check the status of your current projects.</p>
              </div>

              <Link to="/employee-projects">
                View All Projects
              </Link>
            </div>

            <div className="employee-dashboard-project-list">
              {projects.length === 0 ? (
                <p>No projects assigned yet.</p>
              ) : (
                projects.slice(0, 5).map((project) => (
                  <div
                    className="employee-dashboard-project-item"
                    key={project._id}
                  >
                    <div className="employee-dashboard-project-heading">
                      <div>
                        <h3>{project.name}</h3>
                        <p>Assigned Project</p>
                      </div>

                      <span
                        className={`employee-dashboard-status ${project.status.toLowerCase().replace(" ", "-")}`}
                      >
                        {project.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

          </section>

          {/* Tools and Access */}
          <section className="employee-dashboard-section">

            <div className="employee-dashboard-section-heading">
              <div>
                <h2>Tools & Access</h2>
                <p>Check your company tool access request status.</p>
              </div>

              <Link to="/employee-tools">
                Manage Access
              </Link>
            </div>

            <div className="employee-dashboard-list">
              {tools.length === 0 ? (
                <p>No tool access requests submitted yet.</p>
              ) : (
                tools.slice(0, 5).map((request) => (
                  <div
                    className="employee-dashboard-list-item"
                    key={request._id}
                  >
                    <span>
                      {request.tool?.name || "Company Tool"}
                    </span>

                    <span
                      className={`employee-dashboard-status ${request.status.toLowerCase().replace(" ", "-")}`}
                    >
                      {request.status}
                    </span>
                  </div>
                ))
              )}
            </div>

            <p className="employee-dashboard-tools-note">
              Pending access requests are reviewed by your Department Manager.
              Approved requests may still require external account provisioning.
            </p>

          </section>

          {/* Joining Information */}
          <section className="employee-dashboard-joining">
            <div>
              <h2>Welcome to Employee360!</h2>
              <p>
                Your joining date is {employee.joiningDate || "not updated"}.
                Complete your pending onboarding activities and keep
                your profile information updated.
              </p>
            </div>

            <Link to="/employee-profile">
              Update Profile
            </Link>
          </section>

        </div>
      </div>
    </div>
  );
}

export default EmployeeDashboard;
