
import { useEffect, useState } from "react";
import EmployeeSidebar from "./EmployeeSidebar.jsx";
import EmployeeNavbar from "./EmployeeNavbar.jsx";
import API from "../api/axios";
import "./EmployeeProfile.css";
import "./EmployeeLayout.css";

function EmployeeProfile() {
  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

  const initialEmployee = {
    name: storedUser.name || "",
    email: storedUser.email || "",
    phone: "",
    address: "",
    employeeId: storedUser.employeeId || "Not assigned",
    department: "",
    designation: "",
    joiningDate: ""
  };

  const [employee, setEmployee] = useState(initialEmployee);
  const [originalEmployee, setOriginalEmployee] = useState(initialEmployee);
  const [isEditing, setIsEditing] = useState(false);
  const [profileExists, setProfileExists] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/employee-profile/my-profile");

        const profile = response.data.profile || response.data;
        const user = profile.user || storedUser;

        const profileData = {
          name: user.name || storedUser.name || "",
          email: user.email || storedUser.email || "",
          phone: profile.phone || "",
          address: profile.address || "",
          employeeId: user.employeeId || "Not assigned",
          department: profile.department || "",
          designation: profile.designation || "",
          joiningDate: formatDate(profile.dateOfJoining)
        };

        setEmployee(profileData);
        setOriginalEmployee(profileData);
        setProfileExists(true);
      } catch (error) {
        if (error.response?.status !== 404) {
          setError(
            error.response?.data?.message ||
            "Unable to load profile details."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const profileData = {
        phone: employee.phone,
        address: employee.address
      };

      let response;

      if (profileExists) {
        response = await API.put(
          "/employee-profile/update",
          profileData
        );
      } else {
        response = await API.post(
          "/employee-profile/create",
          profileData
        );
      }

      setProfileExists(true);
      setOriginalEmployee(employee);
      setIsEditing(false);

      alert(response.data.message || "Profile saved successfully!");
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to save profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEmployee(originalEmployee);
    setIsEditing(false);
    setError("");
  };

  return (
    <div className="employee-layout">
      <EmployeeSidebar />

      <div className="employee-main">
        <EmployeeNavbar
          title="My Profile"
          subtitle="View and manage your personal information."
        />

        <div className="employee-profile-page">

          <div className="profile-page-heading">
            <h2>My Profile</h2>
            <p>Manage your personal and employment details.</p>
          </div>

          {loading ? (
            <p className="profile-loading">Loading profile...</p>
          ) : (
            <>
              {error && (
                <p className="profile-error">{error}</p>
              )}

              <div className="profile-header-card">
                <div className="profile-large-avatar">
                  {employee.name
                    ? employee.name.charAt(0).toUpperCase()
                    : "E"}
                </div>

                <div className="profile-header-info">
                  <h2>{employee.name || "Employee"}</h2>
                  <p>
                    {employee.designation || "Designation not updated"}
                  </p>
                  <span>{employee.employeeId}</span>
                </div>
              </div>

              <form onSubmit={handleSave}>
                <div className="profile-information-card">

                  <div className="profile-card-heading">
                    <div>
                      <h3>Personal Information</h3>
                      <p>Your basic personal details.</p>
                    </div>

                    {!isEditing && (
                      <button
                        type="button"
                        className="profile-edit-btn"
                        onClick={() => setIsEditing(true)}
                      >
                        Edit Profile
                      </button>
                    )}
                  </div>

                  <div className="profile-form-grid">
                    <div className="profile-form-group">
                      <label>Full Name</label>
                      <input
                        type="text"
                        value={employee.name}
                        disabled
                      />
                    </div>

                    <div className="profile-form-group">
                      <label>Email Address</label>
                      <input
                        type="email"
                        value={employee.email}
                        disabled
                      />
                    </div>

                    <div className="profile-form-group">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={employee.phone}
                        onChange={handleChange}
                        disabled={!isEditing}
                        required
                      />
                    </div>

                    <div className="profile-form-group">
                      <label>Address</label>
                      <input
                        type="text"
                        name="address"
                        value={employee.address}
                        onChange={handleChange}
                        disabled={!isEditing}
                        required
                      />
                    </div>
                  </div>

                  {isEditing && (
                    <div className="profile-form-actions">
                      <button
                        type="button"
                        className="profile-cancel-btn"
                        onClick={handleCancel}
                        disabled={saving}
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        className="profile-save-btn"
                        disabled={saving}
                      >
                        {saving ? "Saving..." : "Save Changes"}
                      </button>
                    </div>
                  )}
                </div>
              </form>

              <div className="profile-information-card">
                <div className="profile-card-heading">
                  <div>
                    <h3>Employment Information</h3>
                    <p>Your official work details.</p>
                  </div>

                  <span className="profile-readonly-label">
                    Read Only
                  </span>
                </div>

                <div className="profile-form-grid">
                  <div className="profile-form-group">
                    <label>Employee ID</label>
                    <input
                      value={employee.employeeId}
                      disabled
                    />
                  </div>

                  <div className="profile-form-group">
                    <label>Department</label>
                    <input
                      value={employee.department}
                      disabled
                    />
                  </div>

                  <div className="profile-form-group">
                    <label>Designation</label>
                    <input
                      value={employee.designation}
                      disabled
                    />
                  </div>

                  <div className="profile-form-group">
                    <label>Joining Date</label>
                    <input
                      value={employee.joiningDate}
                      disabled
                    />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default EmployeeProfile;
