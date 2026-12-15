
import { useEffect, useState } from "react";
import ManagerSidebar from "./ManagerSidebar";
import ManagerNavbar from "./ManagerNavbar";
import API from "../api/axios";
import "./ManagerApprovals.css";
import "./ManagerLayout.css";

function ManagerApprovals() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // Fetch team access requests
  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/tool-access/all-requests");

      setRequests(response.data.requests || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to fetch access requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Approve or reject an access request
  const updateRequestStatus = async (id, newStatus) => {
    try {
      setUpdatingId(id);
      setError("");

      await API.put(`/tool-access/review/${id}`, {
        status: newStatus
      });

      setRequests((previousRequests) =>
        previousRequests.map((request) =>
          request._id === id
            ? { ...request, status: newStatus }
            : request
        )
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to update access request."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const pendingCount = requests.filter(
    (request) => request.status === "Pending"
  ).length;

  const approvedCount = requests.filter(
    (request) => request.status === "Approved"
  ).length;

  const rejectedCount = requests.filter(
    (request) => request.status === "Rejected"
  ).length;

  return (
    <div className="manager-layout">
      <ManagerSidebar />

      <div className="manager-main">
        <ManagerNavbar />

        <div className="manager-approvals-page">

          <div className="manager-approvals-heading">
            <h1>Access Approvals</h1>
            <p>
              Review and manage employee requests for company tools.
            </p>
          </div>

          {error && (
            <p className="manager-approval-error">{error}</p>
          )}

          {/* Summary Cards */}
          <div className="manager-approval-summary">

            <div className="manager-approval-card">
              <h3>Total Requests</h3>
              <h2>{requests.length}</h2>
            </div>

            <div className="manager-approval-card">
              <h3>Pending Requests</h3>
              <h2>{pendingCount}</h2>
            </div>

            <div className="manager-approval-card">
              <h3>Approved</h3>
              <h2>{approvedCount}</h2>
            </div>

            <div className="manager-approval-card">
              <h3>Rejected</h3>
              <h2>{rejectedCount}</h2>
            </div>

          </div>

          {/* Requests Table */}
          <div className="manager-approval-content">

            <div className="manager-approval-title">
              <h2>Employee Access Requests</h2>
              <p>
                Review the details before making an approval decision.
              </p>
            </div>

            <div className="manager-approval-table-wrapper">

              {loading ? (
                <p>Loading access requests...</p>
              ) : (
                <table className="manager-approval-table">

                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>Requested Tool</th>
                      <th>Reason</th>
                      <th>Request Date</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {requests.map((request) => (
                      <tr key={request._id}>

                        <td>
                          <div className="manager-request-employee">
                            <strong>
                              {request.employee?.name || "Employee"}
                            </strong>

                            <span>
                              {request.employee?.email || ""}
                            </span>
                          </div>
                        </td>

                        <td>
                          <strong>
                            {request.tool?.name || "Tool"}
                          </strong>
                        </td>

                        <td>{request.reason}</td>

                        <td>
                          {request.createdAt
                            ? new Date(request.createdAt).toLocaleDateString()
                            : "Not available"}
                        </td>

                        <td>
                          <span
                            className={`manager-request-status ${request.status.toLowerCase()}`}
                          >
                            {request.status}
                          </span>
                        </td>

                        <td>
                          {request.status === "Pending" ? (
                            <div className="manager-approval-actions">

                              <button
                                className="manager-approve-button"
                                disabled={updatingId === request._id}
                                onClick={() =>
                                  updateRequestStatus(
                                    request._id,
                                    "Approved"
                                  )
                                }
                              >
                                {updatingId === request._id
                                  ? "Updating..."
                                  : "Approve"}
                              </button>

                              <button
                                className="manager-reject-button"
                                disabled={updatingId === request._id}
                                onClick={() =>
                                  updateRequestStatus(
                                    request._id,
                                    "Rejected"
                                  )
                                }
                              >
                                Reject
                              </button>

                            </div>
                          ) : (
                            <span className="manager-action-completed">
                              Decision Made
                            </span>
                          )}
                        </td>

                      </tr>
                    ))}

                    {requests.length === 0 && (
                      <tr>
                        <td
                          colSpan="6"
                          className="manager-no-requests"
                        >
                          No access requests available.
                        </td>
                      </tr>
                    )}

                  </tbody>
                </table>
              )}

            </div>
          </div>

          {/* Important Note */}
          <div className="manager-approval-note">
            <strong>Note:</strong>
            <p>
              Approval in Employee360 records the manager's decision.
              Actual access to external tools must be provisioned by
              the company's IT administrator.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ManagerApprovals;
