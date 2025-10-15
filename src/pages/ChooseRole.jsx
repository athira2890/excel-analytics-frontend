import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ChooseRole() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [role, setRole] = useState("");

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleSelect = () => {
    if (!role) return; // no selection
    if (role === "admin") navigate("/admin");
    else if (role === "superadmin") navigate("/superadmin-dashboard");
    else navigate("/upload"); // normal user → UploadExcel page
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-purple-50">
      <div className="bg-white p-10 rounded shadow-md text-center w-96">
        <h1 className="text-3xl font-bold text-purple-800 mb-6">
          Choose Your Role
        </h1>

        {/* Dropdown to select role */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border rounded px-4 py-2 w-full mb-6 text-gray-700"
        >
          <option value="">Select Role</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
          <option value="superadmin">Superadmin</option>
        </select>

        <button
          onClick={handleSelect}
          className="w-full bg-purple-700 hover:bg-purple-800 text-white px-4 py-2 rounded transition"
        >
          Continue
        </button>

        {/* Optional description cards */}
        <div className="flex flex-col md:flex-row gap-4 mt-6">
          <div className="flex-1 p-4 rounded shadow bg-gradient-to-r from-purple-700 to-purple-500 text-white">
            <h2 className="text-xl font-bold">Admin</h2>
            <p>Manage users, usage & analytics</p>
          </div>
          <div className="flex-1 p-4 rounded shadow bg-gradient-to-r from-purple-400 to-purple-300 text-white">
            <h2 className="text-xl font-bold">User</h2>
            <p>Upload & analyze Excel files</p>
          </div>
          <div className="flex-1 p-4 rounded shadow bg-gradient-to-r from-yellow-600 to-yellow-400 text-white">
            <h2 className="text-xl font-bold">Superadmin</h2>
            <p>Full system control & settings</p>
          </div>
        </div>
      </div>
    </div>
  );
}
