
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar.jsx";
import Navbar from "./Navbar.jsx";
import API from "../api/axios";
import "./Documents.css";

function Documents() {
  const [documents, setDocuments] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  // Fetch all employee documents
  const fetchDocuments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/employee-documents/all");

      setDocuments(response.data.documents || []);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to fetch employee documents."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  // Approve or reject a document
  const updateStatus = async (id, newStatus) => {
    let remarks = "";

    if (newStatus === "Rejected") {
      remarks = window.prompt("Enter the reason for rejection:");

      if (remarks === null) return;

      if (!remarks.trim()) {
        setError("Please provide a rejection reason.");
        return;
      }
    }

    try {
      setUpdatingId(id);
      setError("");

      await API.put(`/employee-documents/review/${id}`, {
        status: newStatus,
        remarks
      });

      setDocuments((previousDocuments) =>
        previousDocuments.map((doc) =>
          doc._id === id
            ? { ...doc, status: newStatus, remarks }
            : doc
        )
      );

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update document status."
      );
    } finally {
      setUpdatingId("");
    }
  };

  // Filter documents
  const filteredDocuments =
    filter === "All"
      ? documents
      : documents.filter((doc) => {
          if (filter === "Approved") {
            return doc.status === "Verified";
          }

          return doc.status === filter;
        });

  const pendingCount = documents.filter(
    (doc) => doc.status === "Pending"
  ).length;

  const approvedCount = documents.filter(
    (doc) => doc.status === "Verified"
  ).length;

  const rejectedCount = documents.filter(
    (doc) => doc.status === "Rejected"
  ).length;

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  // Display Verified as Approved in the HR interface
  const getDisplayStatus = (status) => {
    return status === "Verified" ? "Approved" : status;
  };

  return (
    <div className="hr-layout">

      <Sidebar />

      <div className="hr-main">

        <Navbar
          title="Document Management"
          subtitle="Review and verify employee documents."
        />

        <div className="documents-content">

          <div className="documents-heading">
            <h2>Employee Documents</h2>
            <p>
              Manage employee document submissions and approvals.
            </p>
          </div>

          {error && (
            <p className="document-error">{error}</p>
          )}

          {/* Document Statistics */}

          <div className="document-stats">

            <div className="document-stat-card">
              <h4>Total Documents</h4>
              <h2>{documents.length}</h2>
            </div>

            <div className="document-stat-card">
              <h4>Pending Review</h4>
              <h2>{pendingCount}</h2>
            </div>

            <div className="document-stat-card">
              <h4>Approved</h4>
              <h2>{approvedCount}</h2>
            </div>

            <div className="document-stat-card">
              <h4>Rejected</h4>
              <h2>{rejectedCount}</h2>
            </div>

          </div>

          {/* Document Table */}

          <div className="documents-table-card">

            <div className="documents-table-heading">

              <div>
                <h3>Submitted Documents</h3>
                <p>
                  Review documents submitted by employees.
                </p>
              </div>

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="All">All Documents</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>

            </div>

            {loading ? (
              <p>Loading documents...</p>
            ) : (

              <div className="documents-table-wrapper">

                <table className="documents-table">

                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>Document Name</th>
                      <th>Document Type</th>
                      <th>Submitted Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>

                    {filteredDocuments.length > 0 ? (

                      filteredDocuments.map((doc) => (

                        <tr key={doc._id}>

                          <td>
                            {doc.user?.name || "Employee"}
                          </td>

                          <td>
                            {doc.fileName || "Document"}
                          </td>

                          <td>
                            {doc.documentType}
                          </td>

                          <td>
                            {formatDate(doc.submittedAt)}
                          </td>

                          <td>
                            <span
                              className={`document-status ${
                                getDisplayStatus(doc.status).toLowerCase()
                              }`}
                            >
                              {getDisplayStatus(doc.status)}
                            </span>
                          </td>

                          <td>

                            <div className="document-actions">

                              {doc.status === "Pending" && (
                                <>
                                  <button
                                    className="approve-btn"
                                    disabled={updatingId === doc._id}
                                    onClick={() =>
                                      updateStatus(doc._id, "Verified")
                                    }
                                  >
                                    {updatingId === doc._id
                                      ? "Updating..."
                                      : "Approve"}
                                  </button>

                                  <button
                                    className="reject-btn"
                                    disabled={updatingId === doc._id}
                                    onClick={() =>
                                      updateStatus(doc._id, "Rejected")
                                    }
                                  >
                                    Reject
                                  </button>
                                </>
                              )}

                              {doc.status === "Verified" && (
                                <span>Reviewed</span>
                              )}

                              {doc.status === "Rejected" && (
                                <span>Reviewed</span>
                              )}

                            </div>

                          </td>

                        </tr>

                      ))

                    ) : (

                      <tr>
                        <td colSpan="6" className="no-documents">
                          No documents found.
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

export default Documents;
