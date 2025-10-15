import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, roles = [] }) {
  const token = localStorage.getItem("token");
  let userRole = null;

  try {
    userRole = JSON.parse(localStorage.getItem("user"))?.role;
  } catch {
    userRole = null;
  }

  // Not logged in
  if (!token) return <Navigate to="/login" replace />;

  // Role not authorized
  if (roles.length && !roles.includes(userRole)) {
    switch (userRole) {
      case "user":
        return <Navigate to="/user/dashboard" replace />;
      case "admin":
        return <Navigate to="/admin/dashboard" replace />;
      case "superadmin":
        return <Navigate to="/superadmin/dashboard" replace />;
      default:
        return <Navigate to="/login" replace />;
    }
  }

  // Authorized
  return children;
}
