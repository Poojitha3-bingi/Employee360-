
import { useEffect, useState } from "react";
import EmployeeSidebar from "./EmployeeSidebar.jsx";
import EmployeeNavbar from "./EmployeeNavbar.jsx";
import API from "../api/axios";
import "./EmployeeProjects.css";
import "./EmployeeLayout.css";

function EmployeeProjects() {
  const [projects, setProjects] = useState([]);
  const [projectTasks, setProjectTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingTask, setUpdatingTask] = useState(null);
  const [error, setError] = useState("");

  // Fetch assigned projects and project tasks
  useEffect(() => {
    const fetchProjectData = async () => {
      try {
        setLoading(true);
        setError("");

        const [projectsResponse, tasksResponse] =
          await Promise.all([
            API.get("/projects/my-projects"),
            API.get("/projects/my-project-tasks")
          ]);

        setProjects(projectsResponse.data.projects || []);
        setProjectTasks(tasksResponse.data.tasks || []);

      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to fetch project details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProjectData();
  }, []);

  // Project summary
  const activeProjects = projects.filter(
    (project) => project.status === "In Progress"
  ).length;

  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  // Format dates
  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  };

  // Update project task status
  const handleTaskStatus = async (taskId, status) => {
    try {
      setUpdatingTask(taskId);
      setError("");

      await API.put(
        `/projects/update-task-status/${taskId}`,
        { status }
      );

      setProjectTasks((previousTasks) =>
        previousTasks.map((task) =>
          task._id === taskId
            ? { ...task, status }
            : task
        )
      );

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to update project task."
      );
    } finally {
      setUpdatingTask(null);
    }
  };

  return (
    <div className="employee-layout">

      <EmployeeSidebar />

      <div className="employee-main">

        <EmployeeNavbar
          title="Assigned Projects"
          subtitle="View the projects assigned to you and track your work."
        />

        <div className="assigned-projects-content">

          {/* Heading */}

          <div className="assigned-projects-heading">
            <h2>Assigned Projects</h2>
            <p>
              View your project assignments and track your work.
            </p>
          </div>

          {error && (
            <p className="project-error">{error}</p>
          )}

          {loading ? (
            <p>Loading project details...</p>
          ) : (
            <>
              {/* Summary Cards */}

              <div className="assigned-projects-summary">

                <div className="assigned-summary-card">
                  <h3>{projects.length}</h3>
                  <p>Total Projects</p>
                </div>

                <div className="assigned-summary-card">
                  <h3>{activeProjects}</h3>
                  <p>Active Projects</p>
                </div>

                <div className="assigned-summary-card">
                  <h3>{completedProjects}</h3>
                  <p>Completed Projects</p>
                </div>

              </div>

              {/* Assigned Projects */}

              <div className="assigned-projects-list">

                <h2>My Projects</h2>

                {projects.length === 0 ? (
                  <p>No projects assigned yet.</p>
                ) : (
                  projects.map((project) => (

                    <div
                      className="assigned-project-card"
                      key={project._id}
                    >

                      <div className="assigned-project-header">

                        <h3>{project.name}</h3>

                        <span
                          className={`assigned-project-status ${
                            (project.status || "Not Started")
                              .toLowerCase()
                              .replace(/\s+/g, "-")
                          }`}
                        >
                          {project.status}
                        </span>

                      </div>

                      <p className="assigned-project-description">
                        {project.description || "No description provided."}
                      </p>

                      {/* Project Information */}

                      <div className="assigned-project-details">

                        <div>
                          <span>Assigned By</span>
                          <strong>
                            {project.assignedBy?.name || "Not specified"}
                          </strong>
                        </div>

                        <div>
                          <span>Start Date</span>
                          <strong>
                            {formatDate(project.startDate)}
                          </strong>
                        </div>

                        <div>
                          <span>Deadline</span>
                          <strong>
                            {formatDate(project.dueDate)}
                          </strong>
                        </div>

                      </div>

                    </div>

                  ))
                )}

              </div>

              {/* Project Tasks */}

              <div className="assigned-projects-list">

                <h2>My Project Tasks</h2>

                {projectTasks.length === 0 ? (
                  <p>No project tasks assigned yet.</p>
                ) : (
                  projectTasks.map((task) => (

                    <div
                      className="assigned-project-card"
                      key={task._id}
                    >

                      <div className="assigned-project-header">
                        <h3>{task.title}</h3>

                        <span
                          className={`assigned-project-status ${
                            (task.status || "Pending")
                              .toLowerCase()
                              .replace(/\s+/g, "-")
                          }`}
                        >
                          {task.status}
                        </span>
                      </div>

                      <p className="assigned-project-description">
                        {task.description || "No description provided."}
                      </p>

                      <div className="assigned-project-details">

                        <div>
                          <span>Project</span>
                          <strong>
                            {task.project?.name || "Project"}
                          </strong>
                        </div>

                        <div>
                          <span>Assigned By</span>
                          <strong>
                            {task.assignedBy?.name || "Not specified"}
                          </strong>
                        </div>

                        <div>
                          <span>Deadline</span>
                          <strong>
                            {formatDate(task.dueDate)}
                          </strong>
                        </div>

                      </div>

                      <div className="project-task-actions">

                        <label>Update Task Status</label>

                        <select
                          value={task.status}
                          disabled={updatingTask === task._id}
                          onChange={(e) =>
                            handleTaskStatus(
                              task._id,
                              e.target.value
                            )
                          }
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                        </select>

                        {updatingTask === task._id && (
                          <span>Updating...</span>
                        )}

                      </div>

                    </div>

                  ))
                )}

              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default EmployeeProjects;
