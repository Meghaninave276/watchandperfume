// src/components/Adminpanel/AdminLayout/AdminLayout.jsx
import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../Sidebar/Sidebar";
import "./AdminLayout.css";


export default function AdminLayout() {
  const navigate = useNavigate();
  const admin = JSON.parse(localStorage.getItem("currentAdmin"));

  useEffect(() => {
    if (!admin) {
      navigate("/login");
    }
  }, [admin, navigate]);

  if (!admin) return null; // Prevent rendering before redirect

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-content flex-grow-1 p-3">
        <Outlet />
      </div>
    </div>
  );
}
