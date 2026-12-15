
import { useEffect, useState } from "react";
import ManagerSidebar from "./ManagerSidebar";
import ManagerNavbar from "./ManagerNavbar";
import API from "../api/axios";
import "./ManageResignations.css";
import "./ManagerLayout.css";

function ManageResignations() {
  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [managerComments, setManagerComments] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Fetch team resignation requests
  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/resignations/manager/all");

      setRequests(response.data.resignations || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to fetch resignation requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const pendingCount = requests.filter(
    (request) => request.status === "Pending"
  ).length;

  const forwardedCount = requests.filter(
    (request) => request.status === "Forwarded to HR"
  ).length;

  const acknowledgedCount = requests.filter(
    (request) => request.status === "Approved"
  ).length;

  const handleViewDetails = (request) => {
    setSelectedRequest(request);
    setManagerComments(request.managerRemarks || "");
    setError("");
  };

  // Review and forward resignation to HR
  const handleReview = async (newStatus) => {
    if (!selectedRequest) return;

    if (newStatus === "Forwarded to HR" && !managerComments.trim()) {
      setError("Please enter your comments before forwarding.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await API.put(
        `/resignations/manager/review/${selectedRequest._id}`,
        {
          status: newStatus,
          managerRemarks: managerComments.trim()
        }
      );

      setSelectedRequest(null);
      setManagerComments("");

      await fetchRequests();
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to update resignation request."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not provided";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const getEmployeeProfile = (request) => {
    return request.employee?.employeeProfile ||
      request.employee?.profile ||
      {};
  };

  const getDepartment = (request) => {
    return getEmployeeProfile(request).department || "Not assigned";
  };

  const getDesignation = (request) => {
    return getEmployeeProfile(request).designation || "Not assigned";
  };

  const getEmployeeName = (request) => {
    return request.employee?.name || "Employee";
  };

  return (
    <div className="manager-layout">

      <ManagerSidebar />

      <div className="manager-main">

        <ManagerNavbar />

        <div className="manager-resignations-page">

          <div className="manager-resignations-heading">
            <h2>Manage Resignations</h2>
            <p>
              Review employee resignation requests and forward them to HR.
            </p>
          </div>

          {error && (
            <p className="manager-resignation-error">{error}</p>
          )}

          {/* Summary Cards */}
          <div className="resignation-summary">

            <div className="resignation-card">
              <h3>{requests.length}</h3>
              <p>Total Requests</p>
            </div>

            <div className="resignation-card pending">
              <h3>{pendingCount}</h3>
              <p>Pending Review</p>
            </div>

            <div className="resignation-card acknowledged">
              <h3>{acknowledgedCount}</h3>
              <p>Approved</p>
            </div>

            <div className="resignation-card forwarded">
              <h3>{forwardedCount}</h3>
              <p>Forwarded to HR</p>
            </div>

          </div>

          {/* Resignation Table */}
          <div className="resignation-table-container">

            <h3>Employee Resignation Requests</h3>

            <div className="resignation-table-wrapper">

              {loading ? (
                <p>Loading resignation requests...</p>
              ) : (
                <table className="resignation-table">

                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>Department</th>
                      <th>Reason</th>
                      <th>Last Working Day</th>
                      <th>Submitted Date</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {requests.map((request) => (
                      <tr key={request._id}>

                        <td>
                          <strong>{getEmployeeName(request)}</strong>
                          <small>
                            {request.employee?.email || ""}
                          </small>
                        </td>

                        <td>{getDepartment(request)}</td>

                        <td>{request.reason}</td>

                        <td>
                          {formatDate(
                            request.proposedLastWorkingDay
                          )}
                        </td>

                        <td>
                          {formatDate(request.createdAt)}
                        </td>

                        <td>
                          <span
                            className={`resignation-status ${
                              request.status
                                .toLowerCase()
                                .replaceAll(" ", "-")
                            }`}
                          >
                            {request.status}
                          </span>
                        </td>

                        <td>
                          <button
                            className="resignation-view-btn"
                            onClick={() => handleViewDetails(request)}
                          >
                            View Details
                          </button>
                        </td>

                      </tr>
                    ))}

                    {requests.length === 0 && (
                      <tr>
                        <td colSpan="7">
                          No resignation requests available.
                        </td>
                      </tr>
                    )}

                  </tbody>
                </table>
              )}

            </div>
          </div>

          {/* Details Modal */}
          {selectedRequest && (

            <div className="resignation-modal-overlay">

              <div className="resignation-modal">

                <div className="resignation-modal-header">
                  <h3>Resignation Details</h3>

                  <button
                    onClick={() => {
                      setSelectedRequest(null);
                      setError("");
                    }}
                    className="resignation-close-btn"
                  >
                    ×
                  </button>
                </div>

                <div className="resignation-details">

                  <p>
                    <strong>Employee Name:</strong>{" "}
                    {getEmployeeName(selectedRequest)}
                  </p>

                  <p>
                    <strong>Email:</strong>{" "}
                    {selectedRequest.employee?.email || "Not available"}
                  </p>

                  <p>
                    <strong>Department:</strong>{" "}
                    {getDepartment(selectedRequest)}
                  </p>

                  <p>
                    <strong>Designation:</strong>{" "}
                    {getDesignation(selectedRequest)}
                  </p>

                  <p>
                    <strong>Reason:</strong>{" "}
                    {selectedRequest.reason}
                  </p>

                  <p>
                    <strong>Proposed Last Working Day:</strong>{" "}
                    {formatDate(
                      selectedRequest.proposedLastWorkingDay
                    )}
                  </p>

                  <p>
                    <strong>Employee Comments:</strong>{" "}
                    {selectedRequest.reason}
                  </p>

                  <p>
                    <strong>Current Status:</strong>{" "}
                    {selectedRequest.status}
                  </p>

                  {selectedRequest.managerRemarks && (
                    <p>
                      <strong>Manager Comments:</strong>{" "}
                      {selectedRequest.managerRemarks}
                    </p>
                  )}

                </div>

                {/* Pending Request */}
                {selectedRequest.status === "Pending" && (
                  <div className="resignation-manager-comments">

                    <label>Manager Comments</label>

                    <textarea
                      value={managerComments}
                      onChange={(e) =>
                        setManagerComments(e.target.value)
                      }
                      placeholder="Enter your review comments..."
                    />

                    <button
                      className="resignation-acknowledge-btn"
                      disabled={submitting}
                      onClick={() => handleReview("Forwarded to HR")}
                    >
                      {submitting
                        ? "Submitting..."
                        : "Forward to HR"}
                    </button>

                  </div>
                )}

                {/* Forwarded Request */}
                {selectedRequest.status === "Forwarded to HR" && (
                  <p className="resignation-forwarded-message">
                    This resignation request has been forwarded to HR
                    for further processing.
                  </p>
                )}

                {/* Approved or Rejected by HR */}
                {(selectedRequest.status === "Approved" ||
                  selectedRequest.status === "Rejected") && (
                  <p className="resignation-forwarded-message">
                    HR has reviewed this resignation request.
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

export default ManageResignations;
