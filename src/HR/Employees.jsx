
import { useState } from "react";
import Sidebar from "./Sidebar.jsx";
import Navbar from "./Navbar.jsx";
import "./Employees.css";

function Employees() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      empId: "EMP001",
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      department: "IT",
      designation: "Software Developer",
      joiningDate: "2026-12-10",
      status: "Active"
    },
    {
      id: 2,
      empId: "EMP002",
      name: "Priya Reddy",
      email: "priya@gmail.com",
      department: "HR",
      designation: "HR Executive",
      joiningDate: "2026-12-12",
      status: "Active"
    },
    {
      id: 3,
      empId: "EMP003",
      name: "Arjun Kumar",
      email: "arjun@gmail.com",
      department: "Finance",
      designation: "Accountant",
      joiningDate: "2026-12-14",
      status: "Pending"
    }
  ]);

  const emptyForm = {
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    joiningDate: "",
    status: "Active"
  };

  const [formData, setFormData] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add or update employee
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId !== null) {
      setEmployees((prev) =>
        prev.map((employee) =>
          employee.id === editingId
            ? { ...employee, ...formData }
            : employee
        )
      );
    } else {
      const newEmployee = {
        ...formData,
        id: Date.now(),
        empId: `EMP${String(employees.length + 1).padStart(3, "0")}`
      };

      setEmployees((prev) => [...prev, newEmployee]);
    }

    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  // Edit employee
  const handleEdit = (employee) => {
    setFormData({
      name: employee.name,
      email: employee.email,
      phone: employee.phone || "",
      department: employee.department,
      designation: employee.designation,
      joiningDate: employee.joiningDate,
      status: employee.status
    });

    setEditingId(employee.id);
    setShowForm(true);
  };

  // Delete employee
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (confirmDelete) {
      setEmployees((prev) =>
        prev.filter((employee) => employee.id !== id)
      );
    }
  };

  // Cancel form
  const handleCancel = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  // Search employees
  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase()) ||
    employee.email.toLowerCase().includes(search.toLowerCase()) ||
    employee.empId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="hr-layout">

      <Sidebar />

      <div className="hr-main">

        <Navbar />

        <main className="employees-content">

          {/* PAGE HEADING */}

          <div className="employees-heading">
            <div>
              <h2>Employee Management</h2>
              <p>Manage and maintain employee information.</p>
            </div>

            <button
              className="add-employee-btn"
              onClick={() => {
                if (showForm && editingId === null) {
                  handleCancel();
                } else {
                  setFormData(emptyForm);
                  setEditingId(null);
                  setShowForm(true);
                }
              }}
            >
              + Add Employee
            </button>
          </div>

          {/* EMPLOYEE FORM */}

          {showForm && (
            <div className="employee-form-card">

              <h3>
                {editingId !== null
                  ? "Edit Employee"
                  : "Add New Employee"}
              </h3>

              <form onSubmit={handleSubmit}>

                <div className="employee-form-grid">

                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter employee name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter email"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                    />
                  </div>

                  <div className="form-group">
                    <label>Department</label>
                    <select
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Department</option>
                      <option value="IT">IT</option>
                      <option value="HR">HR</option>
                      <option value="Finance">Finance</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Sales">Sales</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Designation</label>
                    <input
                      type="text"
                      name="designation"
                      value={formData.designation}
                      onChange={handleChange}
                      placeholder="Enter designation"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Joining Date</label>
                    <input
                      type="date"
                      name="joiningDate"
                      value={formData.joiningDate}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Status</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      <option value="Active">Active</option>
                      <option value="Pending">Pending</option>
                    </select>
                  </div>

                </div>

                {/* FORM BUTTONS */}

                <div className="employee-form-buttons">

                  <button
                    type="submit"
                    className="save-btn"
                  >
                    {editingId !== null
                      ? "Update Employee"
                      : "Save Employee"}
                  </button>

                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>

                </div>

              </form>
            </div>
          )}

          {/* EMPLOYEE DIRECTORY */}

          <div className="employee-list-card">

            <div className="employee-list-heading">

              <div>
                <h3>Employee Directory</h3>
                <p>{employees.length} employees in total</p>
              </div>

              <input
                type="text"
                placeholder="Search by name, email or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

            {/* EMPLOYEE TABLE */}

            <div className="employee-table-wrapper">

              <table className="employee-table">

                <thead>
                  <tr>
                    <th>Employee ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Designation</th>
                    <th>Joining Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredEmployees.length > 0 ? (

                    filteredEmployees.map((employee) => (

                      <tr key={employee.id}>

                        <td>{employee.empId}</td>
                        <td>{employee.name}</td>
                        <td>{employee.email}</td>
                        <td>{employee.department}</td>
                        <td>{employee.designation}</td>
                        <td>{employee.joiningDate}</td>

                        <td>
                          <span
                            className={
                              employee.status === "Active"
                                ? "employee-active"
                                : "employee-pending"
                            }
                          >
                            {employee.status}
                          </span>
                        </td>

                        <td>
                          <div className="employee-actions">

                            <button
                              className="edit-btn"
                              onClick={() => handleEdit(employee)}
                            >
                              Edit
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => handleDelete(employee.id)}
                            >
                              Delete
                            </button>

                          </div>
                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td
                        colSpan="8"
                        className="no-employees"
                      >
                        No employees found.
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}

export default Employees;
