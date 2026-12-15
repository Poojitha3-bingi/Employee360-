
import { useEffect, useState } from "react";
import ManagerSidebar from "./ManagerSidebar";
import ManagerNavbar from "./ManagerNavbar";
import API from "../api/axios";
import "./ManagerProjects.css";
import "./ManagerLayout.css";

function ManagerProjects() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);

  const [projectId, setProjectId] = useState("");
  const [taskTitle, setTaskTitle] = useState("");
  const [employeeId, setEmployeeId] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Fetch projects, tasks and team members
  const fetchProjectData = async () => {
    try {
      setLoading(true);
      setError("");

      const results = await Promise.allSettled([
        API.get("/projects/team-projects"),
        API.get("/projects/team-project-tasks"),
        API.get("/employees/team")
      ]);

      if (results[0].status === "fulfilled") {
        setProjects(results[0].value.data.projects || []);
      }

      if (results[1].status === "fulfilled") {
        setTasks(
          results[1].value.data.tasks ||
          results[1].value.data.projectTasks ||
          []
        );
      }

      if (results[2].status === "fulfilled") {
        setTeamMembers(
          results[2].value.data.teamMembers || []
        );
      }

      if (results.every((result) => result.status === "rejected")) {
        setError("Unable to load project details.");
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to load project details."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectData();
  }, []);

  // Assign a new project task
  const handleAssignTask = async (e) => {
    e.preventDefault();
    setError("");

    if (!projectId || !taskTitle.trim() || !employeeId) {
      setError("Please fill in all the required fields.");
      return;
    }

    try {
      setSubmitting(true);

      await API.post("/projects/create-task", {
        projectId,
        title: taskTitle.trim(),
        assignedTo: employeeId
      });

      setProjectId("");
      setTaskTitle("");
      setEmployeeId("");

      await fetchProjectData();

      alert("Project task assigned successfully.");
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to assign project task."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Update task status
  const updateTaskStatus = async (id, newStatus) => {
    try {
      await API.put(`/projects/update-task-status/${id}`, {
        status: newStatus
      });

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task._id === id
            ? { ...task, status: newStatus }
            : task
        )
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to update task status."
      );
    }
  };

  // Project progress based on completed tasks
  const getProjectProgress = (projectId) => {
    const projectTasks = tasks.filter(
      (task) =>
        task.project?._id === projectId ||
        task.project === projectId
    );

    if (projectTasks.length === 0) return 0;

    const completedTasks = projectTasks.filter(
      (task) => task.status === "Completed"
    ).length;

    return Math.round(
      (completedTasks / projectTasks.length) * 100
    );
  };

  const getProjectMembers = (id) => {
    const project = projects.find(
      (item) => item._id === id
    );

    if (!project) return "Not assigned";

    if (project.assignedTo?.name) {
      return project.assignedTo.name;
    }

    const members = teamMembers.filter(
      (employee) =>
        employee._id === project.assignedTo ||
        employee._id === project.assignedTo?._id
    );

    return members.map((member) => member.name).join(", ") ||
      "Not assigned";
  };

  const inProgressProjects = projects.filter(
    (project) => project.status === "In Progress"
  ).length;

  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  const getTaskProjectName = (task) => {
    if (task.project?.name) return task.project.name;

    const project = projects.find(
      (item) =>
        item._id === task.project ||
        item._id === task.project?._id
    );

    return project?.name || "Project";
  };

  const getTaskEmployeeName = (task) => {
    if (task.assignedTo?.name) return task.assignedTo.name;

    const employee = teamMembers.find(
      (item) =>
        item._id === task.assignedTo ||
        item._id === task.assignedTo?._id
    );

    return employee?.name || "Employee";
  };

  return (
    <div className="manager-layout">
      <ManagerSidebar />

      <div className="manager-main">
        <ManagerNavbar />

        <div className="manager-projects-page">

          {/* Heading */}
          <div className="manager-projects-heading">
            <h1>Team Projects</h1>
            <p>
              Monitor projects and manage your team's tasks.
            </p>
          </div>

          {error && (
            <p className="manager-project-error">{error}</p>
          )}

          {loading ? (
            <p>Loading project details...</p>
          ) : (
            <>
              {/* Summary Cards */}
              <div className="manager-project-summary">

                <div className="manager-project-card">
                  <h3>Total Projects</h3>
                  <h2>{projects.length}</h2>
                </div>

                <div className="manager-project-card">
                  <h3>In Progress</h3>
                  <h2>{inProgressProjects}</h2>
                </div>

                <div className="manager-project-card">
                  <h3>Completed</h3>
                  <h2>{completedProjects}</h2>
                </div>

                <div className="manager-project-card">
                  <h3>Total Tasks</h3>
                  <h2>{tasks.length}</h2>
                </div>

              </div>

              {/* Assigned Projects */}
              <section className="manager-project-section">
                <h2>Assigned Projects</h2>

                <div className="manager-project-list">
                  {projects.map((project) => {
                    const progress = getProjectProgress(project._id);

                    return (
                      <div
                        className="manager-project-item"
                        key={project._id}
                      >
                        <div className="manager-project-top">
                          <div>
                            <h3>{project.name}</h3>
                            <p>{project.description}</p>
                          </div>

                          <span
                            className={
                              project.status === "Completed"
                                ? "project-status completed"
                                : "project-status progress"
                            }
                          >
                            {project.status}
                          </span>
                        </div>

                        <div className="manager-project-progress">
                          <div className="manager-progress-label">
                            <span>Project Progress</span>
                            <strong>{progress}%</strong>
                          </div>

                          <div className="manager-progress-bar">
                            <div
                              className="manager-progress-fill"
                              style={{
                                width: `${progress}%`
                              }}
                            ></div>
                          </div>
                        </div>

                        <div className="manager-project-members">
                          <strong>Assigned Employee:</strong>
                          <p>{getProjectMembers(project._id)}</p>
                        </div>
                      </div>
                    );
                  })}

                  {projects.length === 0 && (
                    <p>No projects assigned to your team yet.</p>
                  )}
                </div>
              </section>

              {/* Assign Project Task */}
              <section className="manager-assign-section">
                <h2>Assign Project Task</h2>

                <form onSubmit={handleAssignTask}>

                  <div className="manager-form-group">
                    <label>Select Project</label>

                    <select
                      value={projectId}
                      onChange={(e) => setProjectId(e.target.value)}
                      required
                    >
                      <option value="">Choose Project</option>

                      {projects.map((project) => (
                        <option
                          key={project._id}
                          value={project._id}
                        >
                          {project.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="manager-form-group">
                    <label>Task Title</label>

                    <input
                      type="text"
                      placeholder="Enter task title"
                      value={taskTitle}
                      onChange={(e) => setTaskTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="manager-form-group">
                    <label>Assign To</label>

                    <select
                      value={employeeId}
                      onChange={(e) => setEmployeeId(e.target.value)}
                      required
                    >
                      <option value="">Choose Employee</option>

                      {teamMembers.map((employee) => (
                        <option
                          key={employee._id}
                          value={employee._id}
                        >
                          {employee.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="manager-assign-button"
                    disabled={submitting}
                  >
                    {submitting ? "Assigning..." : "Assign Task"}
                  </button>

                </form>
              </section>

              {/* Project Tasks */}
              <section className="manager-task-section">
                <h2>Project Tasks</h2>

                <div className="manager-task-table-wrapper">
                  <table className="manager-task-table">

                    <thead>
                      <tr>
                        <th>Task</th>
                        <th>Project</th>
                        <th>Employee</th>
                        <th>Status</th>
                        <th>Update Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {tasks.map((task) => (
                        <tr key={task._id}>
                          <td>{task.title}</td>

                          <td>{getTaskProjectName(task)}</td>

                          <td>{getTaskEmployeeName(task)}</td>

                          <td>{task.status}</td>

                          <td>
                            <select
                              value={task.status}
                              onChange={(e) =>
                                updateTaskStatus(
                                  task._id,
                                  e.target.value
                                )
                              }
                            >
                              <option value="Pending">Pending</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Completed">Completed</option>
                            </select>
                          </td>
                        </tr>
                      ))}

                      {tasks.length === 0 && (
                        <tr>
                          <td colSpan="5">
                            No project tasks found.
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

export default ManagerProjects;
