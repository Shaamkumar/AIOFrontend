import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AdminLogin.css";

function AdminRegister() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const formData = {
      name: e.target.name.value,
      mail: e.target.mail.value,
      password: e.target.password.value,
      mobile_number: e.target.mobile.value,
      photo: e.target.photo.value,
    };

    try {
      const response = await fetch("http://localhost:8080/admin/Register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess("Admin registered successfully! Redirecting to login...");
        setTimeout(() => navigate("/admin/login"), 1500);
      } else {
        const data = await response.json();
        setError(data.message || "Registration failed. Email may already exist.");
      }
    } catch (err) {
      setError("Failed to connect to server");
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div style={{ textAlign: "center", marginBottom: "0.5rem" }}>
          <span className="admin-login-badge">📝 Register Admin</span>
        </div>
        <h2>Admin Registration</h2>

        {error && <div className="admin-login-error">{error}</div>}
        {success && <div className="admin-login-success">{success}</div>}

        <form className="admin-login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input type="text" id="name" name="name" placeholder="Enter admin name" required />
          </div>

          <div className="form-group">
            <label htmlFor="mail">Admin Email</label>
            <input type="email" id="mail" name="mail" placeholder="Enter admin email" required />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="Enter password" required />
          </div>

          <div className="form-group">
            <label htmlFor="mobile">Mobile Number</label>
            <input type="number" id="mobile" name="mobile" placeholder="Enter mobile number" required />
          </div>

          <div className="form-group">
            <label htmlFor="photo">Profile Photo URL</label>
            <input type="text" id="photo" name="photo" placeholder="Enter photo URL (optional)" />
          </div>

          <button type="submit" className="admin-login-btn">Register Admin</button>

          <button type="button" className="admin-login-link" onClick={() => navigate("/admin/login")}>
            ← Already have an account? Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminRegister;