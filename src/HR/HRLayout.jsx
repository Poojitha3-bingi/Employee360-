
import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import "./HRLayout.css";

function HRLayout() {
  return (
    <div className="hr-layout">

      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Main Content Section */}
      <div className="hr-main">

        {/* Top Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="hr-content">
          <div className="hr-content-inner">
            <Outlet />
          </div>
        </main>

      </div>
    </div>
  );
}

export default HRLayout;
