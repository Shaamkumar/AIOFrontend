import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Register.css";

function Register() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = {
      name: e.target.name.value,
      password: e.target.password.value,
      mail: e.target.mail.value,
      mobile_number: e.target.mobile_number.value,
    };

    const response = await fetch("http://localhost:8080/api/Register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await response.json();
    console.log("Registered:", data);
    navigate("/login");
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <h2>Create Account</h2>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" placeholder="Enter your name" required />
          </div>

          <div className="form-group">
            <label htmlFor="mail">Email</label>
            <input type="email" id="mail" name="mail" placeholder="Enter your email" required />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="Enter password" required />
          </div>

          <div className="form-group">
            <label htmlFor="mobile_number">Mobile Number</label>
            <input type="tel" id="mobile_number" name="mobile_number" placeholder="Enter mobile number" required />
          </div>

          <button type="submit" className="register-btn">Register</button>

          <button type="button" className="register-link" onClick={() => navigate("/login")}>
            Already have an account? Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;