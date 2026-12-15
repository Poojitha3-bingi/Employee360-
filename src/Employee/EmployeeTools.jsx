
import { useEffect, useState } from "react";
import EmployeeSidebar from "./EmployeeSidebar.jsx";
import EmployeeNavbar from "./EmployeeNavbar.jsx";
import API from "../api/axios";
import "./EmployeeTools.css";
import "./EmployeeLayout.css";

function EmployeeTools() {
  const [tools, setTools] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [requestingTool, setRequestingTool] = useState(null);
  const [error, setError] = useState("");

  // Fetch available tools and employee requests
  const fetchTools = async () => {
    try {
      setLoading(true);
      setError("");

      const [toolsResponse, requestsResponse] =
        await Promise.all([
          API.get("/tool-access/available-tools"),
          API.get("/tool-access/my-requests")
        ]);

      setTools(toolsResponse.data.tools || []);
      setRequests(requestsResponse.data.requests || []);

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to fetch company tools."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTools();
  }, []);

  // Find the employee's request for each tool
  const getToolStatus = (toolId) => {
    const request = requests.find(
      (item) => item.tool?._id === toolId
    );

    return request?.status || "Not Requested";
  };

  // Summary counts
  const activeCount = requests.filter(
    (request) => request.status === "Approved"
  ).length;

  const pendingCount = requests.filter(
    (request) => request.status === "Pending"
  ).length;

  const rejectedCount = requests.filter(
    (request) => request.status === "Rejected"
  ).length;

  // Request access
  const handleRequest = async (toolId) => {
    const reason = window.prompt(
      "Enter why you need access to this tool:"
    );

    if (!reason || !reason.trim()) {
      return;
    }

    try {
      setRequestingTool(toolId);
      setError("");

      await API.post("/tool-access/request", {
        toolId,
        reason: reason.trim()
      });

      alert("Access request submitted successfully!");

      await fetchTools();

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to submit access request."
      );
    } finally {
      setRequestingTool(null);
    }
  };

  // Tool icons
  const getToolIcon = (name) => {
    const icons = {
      GitHub: "💻",
      Jira: "📋",
      Slack: "💬",
      AWS: "☁️",
      Figma: "🎨",
      ChatGPT: "🤖",
      "GitHub Copilot": "💻",
      Claude: "🤖",
      "Microsoft Copilot": "🪟"
    };

    return icons[name] || "🛠️";
  };

  return (
    <div className="employee-layout">

      <EmployeeSidebar />

      <div className="employee-main">

        <EmployeeNavbar
          title="Tools & Access"
          subtitle="View your company tools and manage access requests."
        />

        <div className="tools-content">

          {error && (
            <p className="tools-error">{error}</p>
          )}

          {/* Summary Cards */}

          <div className="tools-summary">

            <div className="tools-summary-card">
              <h3>Total Tools</h3>
              <h2>{tools.length}</h2>
            </div>

            <div className="tools-summary-card">
              <h3>Approved Requests</h3>
              <h2>{activeCount}</h2>
            </div>

            <div className="tools-summary-card">
              <h3>Pending Requests</h3>
              <h2>{pendingCount}</h2>
            </div>

            <div className="tools-summary-card">
              <h3>Rejected Requests</h3>
              <h2>{rejectedCount}</h2>
            </div>

          </div>

          {/* Tools Heading */}

          <div className="tools-heading">
            <h2>Company Tools</h2>
            <p>
              Request access to the tools required for your projects.
            </p>
          </div>

          {/* Tools List */}

          {loading ? (
            <p>Loading company tools...</p>
          ) : tools.length === 0 ? (
            <p>No company tools are currently available.</p>
          ) : (
            <div className="tools-list">

              {tools.map((tool) => {
                const status = getToolStatus(tool._id);

                return (
                  <div className="tool-card" key={tool._id}>

                    <div className="tool-card-top">

                      <div className="tool-icon">
                        {getToolIcon(tool.name)}
                      </div>

                      <span
                        className={`tool-status ${
                          status.toLowerCase().replace(/\s+/g, "-")
                        }`}
                      >
                        {status}
                      </span>

                    </div>

                    <h3>{tool.name}</h3>

                    <p className="tool-description">
                      {tool.description}
                    </p>

                    {status === "Not Requested" && (
                      <button
                        className="request-access-btn"
                        onClick={() => handleRequest(tool._id)}
                        disabled={requestingTool === tool._id}
                      >
                        {requestingTool === tool._id
                          ? "Submitting..."
                          : "Request Access"}
                      </button>
                    )}

                    {status === "Pending" && (
                      <button
                        className="access-disabled-btn"
                        disabled
                      >
                        Request Pending
                      </button>
                    )}

                    {status === "Approved" && (
                      <button
                        className="access-disabled-btn"
                        disabled
                      >
                        Request Approved
                      </button>
                    )}

                    {status === "Rejected" && (
                      <button
                        className="access-disabled-btn"
                        disabled
                      >
                        Request Rejected
                      </button>
                    )}

                  </div>
                );
              })}

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default EmployeeTools;
