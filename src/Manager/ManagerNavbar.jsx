
import "./ManagerNavbar.css";

function ManagerNavbar() {
  return (
    <div className="manager-navbar">
      <div>
        <h3>Manager Overview</h3>
        <p>Welcome back! Here's your team overview.</p>
      </div>

      <div className="manager-navbar-profile">
        <div className="manager-profile-circle">A</div>
        <div>
          <h4>Anil Kumar</h4>
          <p>Department Manager</p>
        </div>
      </div>
    </div>
  );
}

export default ManagerNavbar;