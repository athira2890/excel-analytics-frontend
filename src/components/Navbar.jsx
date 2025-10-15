import React from "react";

export default function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <header className="flex justify-between items-center bg-white shadow px-6 py-4">
      <h1 className="text-xl font-bold text-green-700">ExcelAnalytics Admin</h1>
      <span className="px-3 py-1 bg-gray-200 rounded-full">{`Hello, ${user?.name || "Admin"}`}</span>
    </header>
  );
}
