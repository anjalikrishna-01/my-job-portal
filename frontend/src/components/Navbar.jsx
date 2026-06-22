import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        JobPortal
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/jobs">Jobs</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>
        
      </ul>

      <div className="auth-buttons">
        <Link to="/login" className="login-btn">
          Login
        </Link>

        <Link to="/register" className="register-btn">
          Register
        </Link>
      </div>
        <button
    onClick={() => {
        localStorage.removeItem("user");
        window.location.href = "/login";
    }}
    >
    Logout
    </button>

    </nav>
  );
}

export default Navbar;