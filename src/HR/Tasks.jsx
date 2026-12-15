
import { useState } from "react";
import Sidebar from "./Sidebar.jsx";
import Navbar from "./Navbar.jsx";
import "./Tasks.css";

function Tasks() {

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Submit Identity Proof",
      employee: "Rahul Sharma",
      dueDate: "2026-12-18",
      status: "Pending"
    },
    {
      id: 2,
      title: "Complete Employee Profile",
      employee: "Priya Reddy",
      dueDate: "2026-12-17",
      status: "In Progress"
    },
    {
      id: 3,
      title: "Read Company Policies",
      employee: "Arjun Kumar",
      dueDate: "2026-12-20",
      status: "Completed"
    }
  ]);

  const emptyForm = {
    title: "",
    employee: "",
    dueDate: "",
    status: "Pending"
  };

  const [formData, setFormData] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("All");

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add or update a task
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setTasks(
        tasks.map((task) =>
          task.id === editingId
            ? { ...task, ...formData }
            : task
        )
      );
    } else {
      const newTask = {
        ...formData,
        id: Date.now()
      };

      setTasks([...tasks, newTask]);
    }

    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  // Edit task
  const handleEdit = (task) => {
    setFormData({
      title: task.title,
      employee: task.employee,
      dueDate: task.dueDate,
      status: task.status
    });

    setEditingId(task.id);
    setShowForm(true);
  };

  // Delete task
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks(tasks.filter((task) => task.id !== id));
    }
  };

  // Filter tasks
  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter((task) => task.status === filter);

  const pendingCount = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const progressCount = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const handleCancel = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="hr-layout">

      <Sidebar />

      <div className="hr-main">

        <Navbar
          title="Onboarding Tasks"
          subtitle="Assign and track employee onboarding activities."
        />

        <div className="tasks-content">

          <div className="tasks-heading">
            <div>
              <h2>Task Management</h2>
              <p>Manage onboarding tasks assigned to employees.</p>
            </div>

            <button
              className="add-task-btn"
              onClick={() => {
                setFormData(emptyForm);
                setEditingId(null);
                setShowForm(!showForm);
              }}
            >
              + Add Task
            </button>
          </div>

          {/* Task Statistics */}

          <div className="task-stats">

            <div className="task-stat-card">
              <h4>Total Tasks</h4>
              <h2>{tasks.length}</h2>
            </div>

            <div className="task-stat-card">
              <h4>Pending</h4>
              <h2>{pendingCount}</h2>
            </div>

            <div className="task-stat-card">
              <h4>In Progress</h4>
              <h2>{progressCount}</h2>
            </div>

            <div className="task-stat-card">
              <h4>Completed</h4>
              <h2>{completedCount}</h2>
            </div>

          </div>

          {/* Add and Edit Task Form */}

          {showForm && (
            <div className="task-form-card">

              <h3>{editingId ? "Edit Task" : "Add New Task"}</h3>

              <form onSubmit={handleSubmit}>

                <div className="task-form-grid">

                  <div className="task-form-group">
                    <label>Task Name</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="Enter task name"
                      required
                    />
                  </div>

                  <div className="task-form-group">
                    <label>Assign Employee</label>
                    <select
                      name="employee"
                      value={formData.employee}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Employee</option>
                      <option value="Rahul Sharma">Rahul Sharma</option>
                      <option value="Priya Reddy">Priya Reddy</option>
                      <option value="Arjun Kumar">Arjun Kumar</option>
                      <option value="Sneha Rao">Sneha Rao</option>
                    </select>
                  </div>

                  <div className="task-form-group">
                    <label>Due Date</label>
                    <input
                      type="date"
                      name="dueDate"
                      value={formData.dueDate}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="task-form-group">
                    <label>Status</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>

                </div>

                <div className="task-form-buttons">

                  <button type="submit" className="save-task-btn">
                    {editingId ? "Update Task" : "Save Task"}
                  </button>

                  <button
                    type="button"
                    className="cancel-task-btn"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>

                </div>

              </form>

            </div>
          )}

          {/* Task List */}

          <div className="task-list-card">

            <div className="task-list-heading">

              <div>
                <h3>All Onboarding Tasks</h3>
                <p>Track employee task progress.</p>
              </div>

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="All">All Tasks</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>

            </div>

            <div className="task-table-wrapper">

              <table className="task-table">

                <thead>
                  <tr>
                    <th>Task Name</th>
                    <th>Assigned Employee</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredTasks.length > 0 ? (
                    filteredTasks.map((task) => (

                      <tr key={task.id}>

                        <td>{task.title}</td>
                        <td>{task.employee}</td>
                        <td>{task.dueDate}</td>

                        <td>
                          <span className={`task-status ${task.status.toLowerCase().replace(" ", "-")}`}>
                            {task.status}
                          </span>
                        </td>

                        <td>
                          <div className="task-actions">

                            <button
                              className="edit-task-btn"
                              onClick={() => handleEdit(task)}
                            >
                              Edit
                            </button>

                            <button
                              className="delete-task-btn"
                              onClick={() => handleDelete(task.id)}
                            >
                              Delete
                            </button>

                          </div>
                        </td>

                      </tr>

                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="no-tasks">
                        No tasks found.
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

export default Tasks;
