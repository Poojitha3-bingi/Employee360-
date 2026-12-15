
import { useEffect, useState } from "react";
import EmployeeSidebar from "./EmployeeSidebar.jsx";
import EmployeeNavbar from "./EmployeeNavbar.jsx";
import API from "../api/axios";
import "./EmployeeResignation.css";
import "./EmployeeLayout.css";

function EmployeeResignation() {
  const [reason, setReason] = useState("");
  const [lastWorkingDay, setLastWorkingDay] = useState("");
  const [resignations, setResignations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const employee = JSON.parse(localStorage.getItem("user") || "{}");

  const fetchResignations = async () => {
    try {
      const response = await API.get("/resignations/my-resignations");
      setResignations(response.data.resignations || []);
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
    fetchResignations();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!reason || !lastWorkingDay) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setSubmitting(true);

      await API.post("/resignations/submit", {
        reason,
        proposedLastWorkingDay: lastWorkingDay
      });

      setReason("");
      setLastWorkingDay("");

      await fetchResignations();

      alert("Resignation request submitted successfully.");
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to submit resignation request."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="employee-layout">
      <EmployeeSidebar />

      <div className="employee-main">
        <EmployeeNavbar />

        <div className="employee-resignation-page">
          <div className="employee-resignation-heading">
            <h1>My Resignation</h1>
            <p>Submit and track your resignation request.</p>
          </div>

          <div className="employee-resignation-card">
            <div className="employee-resignation-card-heading">
              <h2>Resignation Request</h2>
              <p>Please provide the details of your resignation.</p>
            </div>

            <div className="employee-resignation-details">
              <div>
                <label>Employee Name</label>
                <input value={employee.name || ""} readOnly />
              </div>

              <div>
                <label>Email</label>
                <input value={employee.email || ""} readOnly />
              </div>

              <div>
                <label>Role</label>
                <input value={employee.role || "Employee"} readOnly />
              </div>
            </div>

            {error && (
              <p className="employee-resignation-error">{error}</p>
            )}

            <form onSubmit={handleSubmit}>
              <div className="employee-resignation-form-group">
                <label>
                  Reason for Resignation <span>*</span>
                </label>

                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  required
                >
                  <option value="">Select a reason</option>
                  <option value="Career Growth">Career Growth</option>
                  <option value="Higher Studies">Higher Studies</option>
                  <option value="Personal Reasons">Personal Reasons</option>
                  <option value="Relocation">Relocation</option>
                  <option value="Better Opportunity">Better Opportunity</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="employee-resignation-form-group">
                <label>
                  Proposed Last Working Day <span>*</span>
                </label>

                <input
                  type="date"
                  value={lastWorkingDay}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setLastWorkingDay(e.target.value)}
                  required
                />
              </div>

              <div className="employee-resignation-warning">
                <strong>Important</strong>
                <p>
                  Submitting this request does not mean your resignation
                  has been accepted. Your reporting manager and HR will
                  review your request.
                </p>
              </div>

              <button
                type="submit"
                className="employee-resignation-submit"
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Submit Resignation"}
              </button>
            </form>
          </div>

          <div className="employee-resignation-card">
            <div className="employee-resignation-card-heading">
              <h2>My Resignation History</h2>
              <p>Track the status of your submitted requests.</p>
            </div>

            {loading ? (
              <p>Loading resignation requests...</p>
            ) : resignations.length === 0 ? (
              <p>No resignation requests found.</p>
            ) : (
              resignations.map((item) => (
                <div
                  className="employee-resignation-request-details"
                  key={item._id}
                >
                  <p>
                    <strong>Reason:</strong> {item.reason}
                  </p>

                  <p>
                    <strong>Proposed Last Working Day:</strong>{" "}
                    {item.proposedLastWorkingDay
                      ? new Date(item.proposedLastWorkingDay).toLocaleDateString()
                      : "Not available"}
                  </p>

                  {item.confirmedLastWorkingDay && (
                    <p>
                      <strong>Confirmed Last Working Day:</strong>{" "}
                      {new Date(item.confirmedLastWorkingDay).toLocaleDateString()}
                    </p>
                  )}

                  <p>
                    <strong>Status:</strong>{" "}
                    <span>{item.status}</span>
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeResignation;
