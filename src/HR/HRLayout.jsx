
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import "./HRLayout.css";

function HRLayout() {
  return (
    <div className="hr-layout">

      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Main Section */}
      <div className="hr-main">

        {/* Fixed Top Navbar */}
        <Navbar />

        {/* Scrollable Page Content */}
        <main className="hr-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default HRLayout;
