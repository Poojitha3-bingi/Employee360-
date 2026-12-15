
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import Navbar from "./Navbar.jsx";
import API from "../api/axios";
import "./HRDashboard.css";

function HRDashboard() {
  const [employees, setEmployees] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [resignations, setResignations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch HR dashboard data
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const results = await Promise.allSettled([
        API.get("/employees/all"),
        API.get("/employee-documents/all"),
        API.get("/resignations/hr/all")
      ]);

      if (results[0].status === "fulfilled") {
        setEmployees(results[0].value.data.employees || []);
      }

      if (results[1].status === "fulfilled") {
        setDocuments(results[1].value.data.documents || []);
      }

      if (results[2].status === "fulfilled") {
        setResignations(
          results[2].value.data.resignations || []
        );
      }

      if (results.every((result) => result.status === "rejected")) {
        setError("Unable to load dashboard information.");
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to load dashboard information."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Calculate dashboard statistics
  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const newJoiners = employees.filter((employee) => {
    const joiningDate =
      employee.dateOfJoining ||
      employee.employeeProfile?.dateOfJoining;

    if (!joiningDate) return false;

    const date = new Date(joiningDate);
    const today = new Date();
    const thirtyDaysAgo = new Date();

    thirtyDaysAgo.setDate(today.getDate() - 30);

    return date >= thirtyDaysAgo && date <= today;
  }).length;

  const pendingDocuments = documents.filter(
    (document) => document.status === "Pending"
  );

  const pendingResignations = resignations.filter(
    (request) => request.status === "Forwarded to HR"
  ).length;

  const stats = [
    {
      title: "Total Employees",
      value: totalEmployees,
      description: "Employees in organization",
      icon: "👥"
    },
    {
      title: "New Joiners",
      value: newJoiners,
      description: "Joined in the last 30 days",
      icon: "🧑‍💼"
    },
    {
      title: "Pending Documents",
      value: pendingDocuments.length,
      description: "Documents waiting for review",
      icon: "📄"
    },
    {
      title: "Pending Resignations",
      value: pendingResignations,
      description: "Requests forwarded by managers",
      icon: "📋"
    }
  ];

  const getDepartment = (employee) => {
    return (
      employee.department ||
      employee.employeeProfile?.department ||
      "Not assigned"
    );
  };

  const getJoiningDate = (employee) => {
    return (
      employee.dateOfJoining ||
      employee.employeeProfile?.dateOfJoining
    );
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const recentEmployees = [...employees]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) -
        new Date(a.createdAt || 0)
    )
    .slice(0, 5);

  const recentPendingDocuments = pendingDocuments.slice(0, 5);

  return (
    <div className="hr-layout">

      <Sidebar />

      <div className="hr-main">

        <Navbar />

        <div className="hr-content">

          <h2>Dashboard Overview</h2>

          <p className="hr-description">
            Here's what's happening in your organization.
          </p>

          {error && (
            <p className="hr-dashboard-error">{error}</p>
          )}

          {loading ? (
            <p>Loading dashboard information...</p>
          ) : (
            <>

              {/* Statistics Cards */}

              <div className="hr-stats">

                {stats.map((item) => (
                  <div className="hr-card" key={item.title}>

                    <div className="hr-card-icon">
                      {item.icon}
                    </div>

                    <h4>{item.title}</h4>

                    <h2>{item.value}</h2>

                    <p>{item.description}</p>

                  </div>
                ))}

              </div>

              {/* Recent Employees Table */}

              <div className="hr-table-section">

                <div className="section-heading">
                  <h3>Recent Employees</h3>
                  <Link to="/hr-employees">
                    <button>View All</button>
                  </Link>
                </div>

                <div className="hr-table-wrapper">
                  <table>

                    <thead>
                      <tr>
                        <th>Employee Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Joining Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>

                      {recentEmployees.map((employee) => (
                        <tr key={employee._id}>

                          <td>{employee.name}</td>

                          <td>{employee.email}</td>

                          <td>{getDepartment(employee)}</td>

                          <td>
                            {formatDate(getJoiningDate(employee))}
                          </td>

                          <td>
                            <span
                              className={
                                employee.status === "Active"
                                  ? "status-active"
                                  : "status-pending"
                              }
                            >
                              {employee.status}
                            </span>
                          </td>

                        </tr>
                      ))}

                      {recentEmployees.length === 0 && (
                        <tr>
                          <td colSpan="5">
                            No employees found.
                          </td>
                        </tr>
                      )}

                    </tbody>

                  </table>
                </div>

              </div>

              {/* Pending Document Approvals */}

              <div className="hr-approval-section">

                <h3>Pending Document Approvals</h3>

                {recentPendingDocuments.map((document) => (
                  <div
                    className="approval-item"
                    key={document._id}
                  >

                    <div>
                      <h4>
                        {document.user?.name || "Employee"}
                      </h4>

                      <p>{document.documentType}</p>
                    </div>

                    <span className="status-pending">
                      Pending
                    </span>

                  </div>
                ))}

                {recentPendingDocuments.length === 0 && (
                  <p>No pending documents to review.</p>
                )}

              </div>

            </>
          )}

        </div>

      </div>

    </div>
  );
}

export default HRDashboard;
