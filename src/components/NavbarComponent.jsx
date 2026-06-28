import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import AIOLogo from "../assets/AIOLogo.png";
import "../styles/NavbarComponent.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <div className="navbar-wrapper">
      <nav className="navbar-inner">
        <img
          className="navbar-logo"
          src={AIOLogo}
          alt="AIO Logo"
          onClick={() => navigate("/")}
        />

        <div className="navbar-links">
          {user ? (
            <a onClick={() => navigate("/dashboard")} style={{ color: "#e0e0e0", textDecoration: "none", cursor: "pointer" }}>Dashboard</a>
          ) : (
            <a onClick={() => navigate("/")} style={{ color: "#e0e0e0", textDecoration: "none", cursor: "pointer" }}>Home</a>
          )}
          <a href="/about" style={{ color: "#e0e0e0", textDecoration: "none" }}>About</a>
          <a href="/contact" style={{ color: "#e0e0e0", textDecoration: "none" }}>Contact</a>
        </div>

        <div className="navbar-actions">
          {user ? (
            <>
              <span className="navbar-welcome">
                Welcome, {user.name} ({user.mail})
              </span>
              <button
                className="navbar-btn navbar-btn-primary"
                onClick={() => navigate("/dashboard")}
              >
                Dashboard
              </button>
              <button
                className="navbar-btn navbar-btn-icon"
                onClick={() => navigate("/notifications")}
                title="Notifications"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#e0e0e0" }}>
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </button>
              <button
                className="navbar-btn navbar-btn-outline"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                className="navbar-btn navbar-btn-outline"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
              <button
                className="navbar-btn navbar-btn-primary"
                onClick={() => navigate("/register")}
              >
                Sign Up
              </button>
              <button
                className="navbar-btn-admin"
                onClick={() => navigate("/admin/login")}
              >
                Admin
              </button>
            </>
          )}
        </div>
      </nav>
    </div>
  );
}

export default Navbar;