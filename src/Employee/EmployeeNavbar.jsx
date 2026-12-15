
import "./EmployeeNavbar.css";

function EmployeeNavbar({
  title = "Employee Dashboard",
  subtitle = "Welcome back! Here's your onboarding overview."
}) {
  return (
    <div className="employee-top-navbar">

      <div className="employee-navbar-heading">
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>

      <div className="employee-navbar-right">

        <div className="employee-navbar-profile">

          <div className="employee-profile-circle">
            R
          </div>

          <div>
            <h4>Rahul Sharma</h4>
            <p>Employee</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default EmployeeNavbar;
