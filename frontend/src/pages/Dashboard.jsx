import Navbar from "../components/Navbar";
import "./Dashboard.css";
import { Navigate } from "react-router-dom";

function Dashboard() {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
  return <Navigate to="/login" />;
}
  return (
    <>
      <Navbar />

      <div className="dashboard-container">

        <div className="dashboard-header">
          <h1>Welcome Back, {user?.name} 👋</h1>
          <p>Manage your applications and track your progress.</p>
        </div>

        <div className="dashboard-stats">

          <div className="stat-card">
            <h2>12</h2>
            <p>Applied Jobs</p>
          </div>

          <div className="stat-card">
            <h2>5</h2>
            <p>Interviews</p>
          </div>

          <div className="stat-card">
            <h2>25</h2>
            <p>Saved Jobs</p>
          </div>

        </div>

        <div className="applications-section">
          <h2>Recent Applications</h2>

          <div className="application-card">
            <h3>MERN Stack Developer</h3>
            <span>Applied</span>
          </div>

          <div className="application-card">
            <h3>Frontend Developer</h3>
            <span>Interview Scheduled</span>
          </div>

          <div className="application-card">
            <h3>UI/UX Designer</h3>
            <span>Under Review</span>
          </div>

        </div>

      </div>
    </>
  );
}

export default Dashboard;