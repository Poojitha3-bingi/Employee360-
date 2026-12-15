
import { useEffect, useState } from "react";
import EmployeeSidebar from "./EmployeeSidebar.jsx";
import EmployeeNavbar from "./EmployeeNavbar.jsx";
import API from "../api/axios";
import "./EmployeeTasks.css";
import "./EmployeeLayout.css";

function EmployeeTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingTask, setUpdatingTask] = useState(null);
  const [error, setError] = useState("");

  // Fetch assigned onboarding tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get(
        "/onboarding-tasks/my-tasks"
      );

      setTasks(response.data.tasks || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to fetch onboarding tasks."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Calculate completed tasks
  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const progress = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  // Update task status
  const handleComplete = async (id) => {
    try {
      setUpdatingTask(id);
      setError("");

      await API.put(
        `/onboarding-tasks/update-status/${id}`,
        {
          status: "Completed"
        }
      );

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task._id === id
            ? { ...task, status: "Completed" }
            : task
        )
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to update task status."
      );
    } finally {
      setUpdatingTask(null);
    }
  };

  // Format due date
  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  };

  return (
    <div className="employee-layout">

      <EmployeeSidebar />

      <div className="employee-main">

        <EmployeeNavbar
          title="My Tasks"
          subtitle="View and complete your assigned onboarding tasks."
        />

        <div className="employee-tasks-content">

          {/* Page Heading */}

          <div className="employee-tasks-heading">
            <h2>My Tasks</h2>
            <p>
              Complete your assigned activities to finish onboarding.
            </p>
          </div>

          {error && (
            <p className="task-error">{error}</p>
          )}

          {/* Progress Section */}

          <div className="employee-task-progress-card">

            <div className="task-progress-top">
              <div>
                <h3>Onboarding Progress</h3>
                <p>Track your task completion status.</p>
              </div>

              <h2>{progress}%</h2>
            </div>

            <div className="task-progress-bar">
              <div
                className="task-progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <p className="task-progress-text">
              {completedTasks} of {tasks.length} tasks completed
            </p>

          </div>

          {/* Task Summary */}

          <div className="task-summary">

            <div className="task-summary-card">
              <h3>{tasks.length}</h3>
              <p>Total Tasks</p>
            </div>

            <div className="task-summary-card">
              <h3>{completedTasks}</h3>
              <p>Completed</p>
            </div>

            <div className="task-summary-card">
              <h3>{pendingTasks}</h3>
              <p>Pending</p>
            </div>

          </div>

          {/* Task List */}

          <div className="employee-task-list-card">

            <h3>Assigned Tasks</h3>

            <div className="employee-task-list">

              {loading ? (
                <p>Loading tasks...</p>
              ) : tasks.length === 0 ? (
                <p>No onboarding tasks assigned yet.</p>
              ) : (
                tasks.map((task) => (

                  <div
                    className="employee-task-item"
                    key={task._id}
                  >

                    <div className="employee-task-details">

                      <h4>{task.title}</h4>

                      <p>{task.description}</p>

                      <span className="task-due-date">
                        Due Date: {formatDate(task.dueDate)}
                      </span>

                    </div>

                    <div className="employee-task-actions">

                      <span
                        className={`employee-task-status ${
                          (task.status || "Pending")
                            .toLowerCase()
                            .replace(/\s+/g, "-")
                        }`}
                      >
                        {task.status}
                      </span>

                      {task.status !== "Completed" && (
                        <button
                          onClick={() => handleComplete(task._id)}
                          disabled={updatingTask === task._id}
                        >
                          {updatingTask === task._id
                            ? "Updating..."
                            : "Mark as Completed"}
                        </button>
                      )}

                    </div>

                  </div>

                ))
              )}

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default EmployeeTasks;
