// src/components/Adminpanel/Sidebar/Sidebar.jsx
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Gauge,
  ShoppingCart,
  Users,
  BarChart3,
  LogOut,
  Menu,
} from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Sidebar.css";

export default function Sidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 992);

  const toggleSidebar = () => setCollapsed(!collapsed);

  // ✅ Detect screen size changes dynamically
  useEffect(() => {
    const handleResize = () => {
      const mobileView = window.innerWidth < 992;
      setIsMobile(mobileView);
      if (mobileView) {
        setCollapsed(true); // auto-collapse on mobile
      } else {
        setCollapsed(false); // expand on desktop
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const menuItems = [
    { name: "Dashboard", icon: <Gauge size={18} />, path: "/admin" },
    { name: "Orders", icon: <ShoppingCart size={18} />, path: "/admin/orders" },
    { name: "Users", icon: <Users size={18} />, path: "/admin/users" },
    { name: "Analytics", icon: <BarChart3 size={18} />, path: "/admin/analytics" },
  ];

  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        <div className="d-flex align-items-center">
          <img
            src="/src/assets/logos.png"
            height="40"
            width="40"
            alt="logo"
            className="me-2"
          />
          {!collapsed && (
            <span className="fw-bold fs-5 text-white">Time&Essence</span>
          )}
        </div>

        {/* ✅ Show toggle only on large screens */}
        {!isMobile && (
          <button
            onClick={toggleSidebar}
            className="btn btn-sm text-white border-0 fs-5"
          >
            <Menu size={22} />
          </button>
        )}
      </div>

      <div className="menu-links">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`menu-item ${
              location.pathname === item.path ? "active" : ""
            }`}
          >
            {item.icon}
            {!collapsed && <span className="link-text ms-2">{item.name}</span>}
          </Link>
        ))}

        <Link to="/login" className="menu-item text-danger mt-auto">
          <LogOut size={18} />
          {!collapsed && <span className="link-text ms-2">Logout</span>}
        </Link>
      </div>
    </div>
  );
}
