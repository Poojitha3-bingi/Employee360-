import React from "react";
import { Search, Bell, ChevronDown } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="top-navbar">
      {/* Left Section */}
      <div className="navbar-left">
        <div className="navbar-heading">
          <h2>HR Dashboard</h2>
          <p>Welcome back! Here's your employee overview.</p>
        </div>
      </div>

      {/* Right Section */}
      <div className="navbar-right">
        {/* Search */}
        <div className="navbar-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search employees..."
            aria-label="Search employees"
          />
        </div>

        {/* Notifications */}
        <button
          type="button"
          className="notification-button"
          aria-label="Notifications"
        >
          <Bell size={21} />
          <span className="notification-dot"></span>
        </button>

        {/* Profile */}
        <div className="navbar-profile">
          <div className="profile-avatar">HR</div>

          <div className="profile-details">
            <h4>HR Manager</h4>
            <span>Administrator</span>
          </div>

          <ChevronDown size={17} className="profile-chevron" />
        </div>
      </div>
    </header>
  );
}

export default Navbar;