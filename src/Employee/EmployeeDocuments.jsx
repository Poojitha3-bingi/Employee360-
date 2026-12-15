
import { useEffect, useState } from "react";
import EmployeeSidebar from "./EmployeeSidebar.jsx";
import EmployeeNavbar from "./EmployeeNavbar.jsx";
import API from "../api/axios";
import "./EmployeeDocuments.css";
import "./EmployeeLayout.css";

function EmployeeDocuments() {
  const [documentType, setDocumentType] = useState("Aadhaar Card");
  const [selectedFile, setSelectedFile] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  // Fetch employee documents from backend
  const fetchDocuments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get(
        "/employee-documents/my-documents"
      );

      setDocuments(response.data.documents || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to fetch documents."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  // Upload document to backend
  const handleUpload = async (e) => {
    e.preventDefault();

    if (!selectedFile) {
      alert("Please select a file first.");
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png"
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      alert("Only PDF, JPG and PNG files are allowed.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      alert("File size must not exceed 5 MB.");
      return;
    }

    try {
      setUploading(true);
      setError("");

      const formData = new FormData();

      formData.append("documentType", documentType);
      formData.append("document", selectedFile);

      const response = await API.post(
        "/employee-documents/upload",
        formData
      );

      alert(
        response.data.message ||
        "Document uploaded successfully!"
      );

      setSelectedFile(null);
      e.target.reset();

      await fetchDocuments();

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Document upload failed. Please try again."
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="employee-layout">

      <EmployeeSidebar />

      <div className="employee-main">

        <EmployeeNavbar
          title="My Documents"
          subtitle="Upload and manage your onboarding documents."
        />

        <div className="documents-content">

          <div className="documents-heading">
            <h2>My Documents</h2>
            <p>
              Submit your required documents for verification.
            </p>
          </div>

          {error && (
            <p className="document-error">
              {error}
            </p>
          )}

          {/* Upload Document */}

          <div className="upload-document-card">

            <h3>Upload a Document</h3>

            <form onSubmit={handleUpload}>

              <label>Document Type</label>

              <select
                value={documentType}
                onChange={(e) =>
                  setDocumentType(e.target.value)
                }
              >
                <option>Aadhaar Card</option>
                <option>PAN Card</option>
                <option>Education Certificate</option>
                <option>Passport</option>
                <option>Other</option>
              </select>

              <label>Select File</label>

              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) =>
                  setSelectedFile(e.target.files[0] || null)
                }
              />

              {selectedFile && (
                <p className="selected-file">
                  Selected: {selectedFile.name}
                </p>
              )}

              <p>
                Accepted formats: PDF, JPG, PNG. Maximum size: 5 MB.
              </p>

              <button type="submit" disabled={uploading}>
                {uploading ? "Uploading..." : "Upload Document"}
              </button>

            </form>
          </div>

          {/* Submitted Documents */}

          <div className="documents-table-card">

            <h3>Submitted Documents</h3>

            <div className="documents-table-wrapper">

              <table className="documents-table">

                <thead>
                  <tr>
                    <th>Document Name</th>
                    <th>File Name</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  {loading ? (
                    <tr>
                      <td colSpan="3">
                        Loading documents...
                      </td>
                    </tr>
                  ) : documents.length === 0 ? (
                    <tr>
                      <td colSpan="3">
                        No documents uploaded yet.
                      </td>
                    </tr>
                  ) : (
                    documents.map((doc) => (
                      <tr key={doc._id}>
                        <td>{doc.documentType}</td>

                        <td>{doc.fileName}</td>

                        <td>
                          <span
                            className={`document-status ${
                              (doc.status || "Pending")
                                .toLowerCase()
                                .replace(/\s+/g, "-")
                            }`}
                          >
                            {doc.status || "Pending"}
                          </span>
                        </td>
                      </tr>
                    ))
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

export default EmployeeDocuments;
