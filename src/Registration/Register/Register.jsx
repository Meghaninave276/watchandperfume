import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Register.css";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user", // 👈 Default role
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      // ✅ Choose endpoint based on role
      const endpoint =
        formData.role === "admin"
          ? "http://localhost:3000/admins"
          : "http://localhost:3000/users";

      await axios.post(endpoint, {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      alert(`${formData.role === "admin" ? "Admin" : "User"} registered successfully!`);
      navigate("/login");
    } catch (error) {
      console.error("Registration failed:", error);
      setError("Registration failed! Try again later.");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <form onSubmit={handleSubmit}>
          <h2 className="title">Register</h2>

          {error && <p style={{ color: "red" }}>{error}</p>}

          {/* 👇 Role selection */}
          <div className="form-group">
            <select
              name="role"
              className="form-control"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="form-group">
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder={`Enter ${formData.role === "admin" ? "Admin" : "User"} Email`}
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              name="confirmPassword"
              className="form-control"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn-submit">
            Register as {formData.role === "admin" ? "Admin" : "User"}
          </button>

          <p className="login-text">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
