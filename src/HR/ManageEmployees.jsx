
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar.jsx";
import Navbar from "./Navbar.jsx";
import API from "../api/axios";
import "./ManageEmployees.css";

function ManageEmployees() {
  const [employees, setEmployees] = useState([]);
  const [managers, setManagers] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [assigningId, setAssigningId] = useState("");

  // Fetch employees and managers
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const [employeeResponse, managerResponse] =
        await Promise.all([
          API.get("/employees/all"),
          API.get("/employees/managers")
        ]);

      setEmployees(
        employeeResponse.data.employees || []
      );

      setManagers(
        managerResponse.data.managers || []
      );

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to fetch employee information."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Assign manager to employee
  const handleAssignManager = async (employeeId, managerId) => {
    if (!managerId) return;

    try {
      setAssigningId(employeeId);
      setError("");

      await API.put(
        `/employees/${employeeId}/assign-manager`,
        { managerId }
      );

      await fetchEmployees();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to assign manager."
      );
    } finally {
      setAssigningId("");
    }
  };

  // Search and status filtering
  const filteredEmployees = employees.filter((employee) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      employee.name?.toLowerCase().includes(searchText) ||
      employee.email?.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" ||
      employee.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Format joining date
  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  return (
    <div className="hr-layout">

      <Sidebar />

      <div className="hr-main">

        <Navbar />

        <div className="manage-employees-content">

          <h2>Employee Management</h2>

          <p className="manage-description">
            View employees and manage their department assignments.
          </p>

          {/* Summary Cards */}

          <div className="employee-summary">

            <div className="employee-summary-card">
              <h4>Total Employees</h4>
              <h2>{employees.length}</h2>
            </div>

            <div className="employee-summary-card">
              <h4>Active Employees</h4>
              <h2>
                {employees.filter(
                  (employee) => employee.status === "Active"
                ).length}
              </h2>
            </div>

            <div className="employee-summary-card">
              <h4>Exited Employees</h4>
              <h2>
                {employees.filter(
                  (employee) => employee.status === "Exited"
                ).length}
              </h2>
            </div>

          </div>

          {error && (
            <p className="employee-error">{error}</p>
          )}

          {/* Employee List */}

          <div className="employee-list-section">

            <div className="employee-list-heading">

              <h3>All Employees</h3>

              <div className="employee-filters">

                <input
                  type="text"
                  placeholder="Search by name or email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Exited">Exited</option>
                </select>

              </div>

            </div>

            {loading ? (
              <p>Loading employees...</p>
            ) : (

              <div className="employee-table-wrapper">

                <table className="employee-table">

                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>Department</th>
                      <th>Designation</th>
                      <th>Joining Date</th>
                      <th>Manager</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>

                    {filteredEmployees.map((employee) => (

                      <tr key={employee._id}>

                        <td>
                          <strong>{employee.name}</strong>
                          <p>{employee.email}</p>
                        </td>

                        <td>
                          {employee.employeeProfile?.department ||
                            "Not assigned"}
                        </td>

                        <td>
                          {employee.employeeProfile?.designation ||
                            "Not assigned"}
                        </td>

                        <td>
                          {formatDate(
                            employee.employeeProfile?.dateOfJoining
                          )}
                        </td>

                        <td>

                          {employee.status === "Active" ? (

                            <select
                              value={employee.manager?._id || ""}
                              disabled={assigningId === employee._id}
                              onChange={(e) =>
                                handleAssignManager(
                                  employee._id,
                                  e.target.value
                                )
                              }
                            >

                              <option value="">
                                Select Manager
                              </option>

                              {managers.map((manager) => (
                                <option
                                  key={manager._id}
                                  value={manager._id}
                                >
                                  {manager.name}
                                </option>
                              ))}

                            </select>

                          ) : (
                            employee.manager?.name || "Not assigned"
                          )}

                        </td>

                        <td>
                          <span
                            className={
                              employee.status === "Active"
                                ? "employee-active"
                                : "employee-exited"
                            }
                          >
                            {employee.status}
                          </span>
                        </td>

                      </tr>

                    ))}

                    {filteredEmployees.length === 0 && (
                      <tr>
                        <td colSpan="6" className="employee-empty">
                          No employees found.
                        </td>
                      </tr>
                    )}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default ManageEmployees;
