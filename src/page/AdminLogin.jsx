import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const formData = {
      mail: e.target.mail.value,
      password: e.target.password.value,
    };

    try {
      const response = await fetch("http://localhost:8080/admin/Login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("admin", JSON.stringify(data));
        navigate("/admin/dashboard");
      } else {
        setError("Invalid admin credentials");
      }
    } catch (err) {
      setError("Failed to connect to server");
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div style={{ textAlign: "center", marginBottom: "0.5rem" }}>
          <span className="admin-login-badge">🔐 Admin Login</span>
        </div>
        <h2>Admin Panel</h2>

        {error && <div className="admin-login-error">{error}</div>}

        <form className="admin-login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="mail">Admin Email</label>
            <input type="email" id="mail" name="mail" placeholder="Enter admin email" required />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="Enter password" required />
          </div>

          <button type="submit" className="admin-login-btn">Login as Admin</button>

          <button type="button" className="admin-login-link" onClick={() => navigate("/admin/register")}>
            Don't have an account? Register here
          </button>

          <button type="button" className="admin-login-link" onClick={() => navigate("/login")}>
            ← Back to User Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;