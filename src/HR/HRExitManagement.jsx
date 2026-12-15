
import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import "./HRExitManagement.css";

function HRExitManagement() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      employeeId: "EMP001",
      name: "Rahul Sharma",
      department: "IT",
      designation: "Software Developer",
      reason: "Career Growth",
      lastWorkingDay: "2027-01-31",
      status: "Pending HR Review",
      managerComments: "Request reviewed and forwarded to HR.",
      accounts: {
        GitHub: false,
        Jira: false,
        Slack: false,
        AWS: false
      },
      dateConfirmed: false
    },
    {
      id: 2,
      employeeId: "EMP002",
      name: "Priya Reddy",
      department: "IT",
      designation: "Backend Developer",
      reason: "Higher Studies",
      lastWorkingDay: "2027-02-15",
      status: "Exit In Progress",
      managerComments: "Forwarded to HR after manager review.",
      accounts: {
        GitHub: true,
        Jira: false,
        Slack: true,
        AWS: false
      },
      dateConfirmed: true
    }
  ]);

  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [lastWorkingDay, setLastWorkingDay] = useState("");

  const pendingCount = employees.filter(
    (employee) => employee.status === "Pending HR Review"
  ).length;

  const inProgressCount = employees.filter(
    (employee) => employee.status === "Exit In Progress"
  ).length;

  const exitedCount = employees.filter(
    (employee) => employee.status === "Exited"
  ).length;

  const updateEmployee = (id, changes) => {
    setEmployees((previous) =>
      previous.map((employee) =>
        employee.id === id
          ? { ...employee, ...changes }
          : employee
      )
    );

    setSelectedEmployee((previous) =>
      previous && previous.id === id
        ? { ...previous, ...changes }
        : previous
    );
  };

  const openDetails = (employee) => {
    setSelectedEmployee(employee);
    setLastWorkingDay(employee.lastWorkingDay);
  };

  const saveHRReview = () => {
    if (!lastWorkingDay) {
      alert("Please confirm the last working day.");
      return;
    }

    updateEmployee(selectedEmployee.id, {
      lastWorkingDay,
      dateConfirmed: true,
      status: "Exit In Progress"
    });

    alert("HR review saved successfully.");
  };

  const handleAccountChange = (account, checked) => {
    const updatedAccounts = {
      ...selectedEmployee.accounts,
      [account]: checked
    };

    updateEmployee(selectedEmployee.id, {
      accounts: updatedAccounts,
      status: "Exit In Progress"
    });
  };

  const markAsExited = () => {
    const allAccountsRevoked = Object.values(
      selectedEmployee.accounts
    ).every((value) => value === true);

    if (!selectedEmployee.dateConfirmed) {
      alert("Please confirm the last working day first.");
      return;
    }

    if (!allAccountsRevoked) {
      alert("Please complete all access revocation records first.");
      return;
    }

    updateEmployee(selectedEmployee.id, {
      status: "Exited"
    });

    alert("Employee marked as Exited.");
  };

  return (
    <div className="hr-exit-layout">

      <Sidebar />

      <div className="hr-exit-main">

        <Navbar />

        <div className="hr-exit-page">

          <div className="hr-exit-heading">
            <h2>Exit Management</h2>
            <p>
              Review employee exits and track offboarding activities.
            </p>
          </div>

          {/* Summary Cards */}
          <div className="hr-exit-summary">

            <div className="hr-exit-card">
              <h3>{employees.length}</h3>
              <p>Total Resignations</p>
            </div>

            <div className="hr-exit-card pending">
              <h3>{pendingCount}</h3>
              <p>Pending HR Review</p>
            </div>

            <div className="hr-exit-card progress">
              <h3>{inProgressCount}</h3>
              <p>Exit In Progress</p>
            </div>

            <div className="hr-exit-card completed">
              <h3>{exitedCount}</h3>
              <p>Employees Exited</p>
            </div>

          </div>

          {/* Employee Table */}
          <div className="hr-exit-table-container">

            <h3>Resignation Requests Forwarded to HR</h3>

            <div className="hr-exit-table-wrapper">

              <table className="hr-exit-table">

                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Department</th>
                    <th>Reason</th>
                    <th>Last Working Day</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {employees.map((employee) => (

                    <tr key={employee.id}>

                      <td>
                        <strong>{employee.name}</strong>
                        <small>{employee.employeeId}</small>
                      </td>

                      <td>{employee.department}</td>

                      <td>{employee.reason}</td>

                      <td>{employee.lastWorkingDay}</td>

                      <td>
                        <span
                          className={`hr-exit-status ${
                            employee.status
                              .toLowerCase()
                              .replaceAll(" ", "-")
                          }`}
                        >
                          {employee.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="hr-exit-view-btn"
                          onClick={() => openDetails(employee)}
                        >
                          Manage Exit
                        </button>
                      </td>

                    </tr>

                  ))}
                </tbody>

              </table>

            </div>

          </div>

          {/* Exit Details Modal */}
          {selectedEmployee && (

            <div className="hr-exit-modal-overlay">

              <div className="hr-exit-modal">

                <div className="hr-exit-modal-header">
                  <h3>Employee Exit Details</h3>

                  <button
                    className="hr-exit-close"
                    onClick={() => setSelectedEmployee(null)}
                  >
                    ×
                  </button>
                </div>

                <div className="hr-exit-employee-details">

                  <p>
                    <strong>Employee:</strong>{" "}
                    {selectedEmployee.name}
                  </p>

                  <p>
                    <strong>Employee ID:</strong>{" "}
                    {selectedEmployee.employeeId}
                  </p>

                  <p>
                    <strong>Department:</strong>{" "}
                    {selectedEmployee.department}
                  </p>

                  <p>
                    <strong>Designation:</strong>{" "}
                    {selectedEmployee.designation}
                  </p>

                  <p>
                    <strong>Resignation Reason:</strong>{" "}
                    {selectedEmployee.reason}
                  </p>

                  <p>
                    <strong>Manager Comments:</strong>{" "}
                    {selectedEmployee.managerComments}
                  </p>

                </div>

                <div className="hr-exit-date-section">

                  <label>Confirm Last Working Day</label>

                  <input
                    type="date"
                    value={lastWorkingDay}
                    onChange={(e) => setLastWorkingDay(e.target.value)}
                    disabled={selectedEmployee.status === "Exited"}
                  />

                  <button
                    className="hr-exit-save-btn"
                    onClick={saveHRReview}
                    disabled={selectedEmployee.status === "Exited"}
                  >
                    Save HR Review
                  </button>

                  <p className="hr-exit-confirmation">
                    {selectedEmployee.dateConfirmed
                      ? "Last working day confirmed."
                      : "Last working day not yet confirmed."}
                  </p>

                </div>

                <div className="hr-exit-access-section">

                  <h4>Company Access Revocation Checklist</h4>

                  <p>
                    Record when IT has completed access removal
                    from each company tool.
                  </p>

                  {Object.entries(selectedEmployee.accounts).map(
                    ([account, revoked]) => (

                      <label
                        className="hr-exit-checkbox"
                        key={account}
                      >

                        <input
                          type="checkbox"
                          checked={revoked}
                          disabled={
                            selectedEmployee.status === "Exited"
                          }
                          onChange={(e) =>
                            handleAccountChange(
                              account,
                              e.target.checked
                            )
                          }
                        />

                        <span>{account} access revoked</span>

                        <small>
                          {revoked ? "Completed" : "Pending"}
                        </small>

                      </label>

                    )
                  )}

                </div>

                <button
                  className="hr-exit-complete-btn"
                  onClick={markAsExited}
                  disabled={selectedEmployee.status === "Exited"}
                >
                  Mark Employee as Exited
                </button>

                {selectedEmployee.status === "Exited" && (
                  <p className="hr-exit-success">
                    This employee's exit process is completed.
                  </p>
                )}

              </div>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default HRExitManagement;
