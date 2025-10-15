import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Sidebar() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const location = useLocation();

  // Highlight active route
  const activeClass = (path) =>
    location.pathname === path
      ? "bg-green-700 text-white"
      : "text-white hover:bg-green-500";

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="w-64 bg-green-600 text-white flex flex-col p-6 min-h-screen shadow-lg">
      {/* Title */}
      <h2 className="text-2xl font-bold mb-8 text-center">
        {user?.role === "admin"
          ? "Admin Panel"
          : user?.role === "superadmin"
          ? "Super Admin"
          : "User Menu"}
      </h2>

      {/* Navigation */}
      <ul className="flex flex-col space-y-2">
        {/* USER LINKS */}
        {user?.role === "user" && (
          <>
            <li>
              <Link
                to="/dashboard/upload"
                className={`block px-4 py-2 rounded ${activeClass("/dashboard/upload")}`}
              >
                Upload Excel
              </Link>
            </li>
            <li>
              <Link
                to="/dashboard/history"
                className={`block px-4 py-2 rounded ${activeClass("/dashboard/history")}`}
              >
                Upload History
              </Link>
            </li>
            <li>
              <Link
                to="/dashboard/profile"
                className={`block px-4 py-2 rounded ${activeClass("/dashboard/profile")}`}
              >
                Profile
              </Link>
            </li>
          </>
        )}

        {/* ADMIN LINKS */}
        {user?.role === "admin" && (
          <>
            <li>
              <Link
                to="/admin-dashboard"
                className={`block px-4 py-2 rounded ${activeClass("/admin-dashboard")}`}
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                to="/admin-files"
                className={`block px-4 py-2 rounded ${activeClass("/admin-files")}`}
              >
                All Files
              </Link>
            </li>
            <li>
              <Link
                to="/admin-users"
                className={`block px-4 py-2 rounded ${activeClass("/admin-users")}`}
              >
                Users
              </Link>
            </li>
          </>
        )}

        {/* SUPERADMIN LINKS */}
        {user?.role === "superadmin" && (
          <>
            <li>
              <Link
                to="/superadmin/dashboard"
                className={`block px-4 py-2 rounded ${activeClass("/superadmin/dashboard")}`}
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                to="/superadmin/files"
                className={`block px-4 py-2 rounded ${activeClass("/superadmin/files")}`}
              >
                Files
              </Link>
            </li>
            <li>
              <Link
                to="/superadmin/users"
                className={`block px-4 py-2 rounded ${activeClass("/superadmin/users")}`}
              >
                Users
              </Link>
            </li>
            <li>
              <Link
                to="/superadmin/admins"
                className={`block px-4 py-2 rounded ${activeClass("/superadmin/admins")}`}
              >
                Admins
              </Link>
            </li>
            <li>
              <Link
                to="/superadmin/register-admin"
                className={`block px-4 py-2 rounded ${activeClass("/superadmin/register-admin")}`}
              >
                Register Admin
              </Link>
            </li>
            <li>
              <Link
                to="/superadmin/profile"
                className={`block px-4 py-2 rounded ${activeClass("/superadmin/profile")}`}
              >
                Profile
              </Link>
            </li>
          </>
        )}
      </ul>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="mt-auto bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition text-white font-semibold"
      >
        Logout
      </button>
    </div>
  );
}
