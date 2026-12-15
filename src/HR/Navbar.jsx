
import "./Navbar.css";

function Navbar({
  title = "HR Dashboard",
  subtitle = "Welcome back! Here's your employee overview."
}) {
  return (
    <div className="top-navbar">

      <div className="navbar-heading">
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>

      <div className="navbar-right">

        <input
          type="text"
          placeholder="Search employees..."
        />

        <div className="navbar-profile">

          <div className="profile-circle">H</div>

          <div>
            <h4>HR Manager</h4>
            <p>Administrator</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Navbar;
