// src/components/Login/Login.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("user"); // 👈 default role
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      let foundUser = null;

      if (role === "admin") {
        // ✅ Check admins table
        const res = await axios.get("http://localhost:3000/admins");
        const admins = res.data;
        foundUser = admins.find(
          (admin) => admin.email === email && admin.password === password
        );

        if (!foundUser) {
          setError("Invalid admin credentials!");
          return;
        }

        localStorage.setItem("currentAdmin", JSON.stringify(foundUser));
        navigate("/admin");
      } else {
        // ✅ Check users table
        const res = await axios.get("http://localhost:3000/users");
        const users = res.data;
        foundUser = users.find(
          (user) => user.email === email && user.password === password
        );

        if (!foundUser) {
          setError("Invalid user credentials!");
          return;
        }

        localStorage.setItem("currentUser", JSON.stringify(foundUser));
        navigate("/");
      }
    } catch (err) {
      console.error(err);
      setError("Login failed! Please try again later.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <form onSubmit={handleLogin}>
          <h2 className="title">Login</h2>

          {error && <p style={{ color: "red" }}>{error}</p>}

          {/* 👇 Role selection */}
          <div className="form-group">
            <select
              className="form-control"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="form-group">
            <input
              type="email"
              className="form-control"
              placeholder={`Enter ${role === "admin" ? "Admin" : "User"} Email`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              className="form-control"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-submit">
            Login as {role === "admin" ? "Admin" : "User"}
          </button>

          <p className="register-text">
            Don’t have an account? <Link to="/register">Register</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
