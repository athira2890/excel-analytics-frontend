import React from "react";
import Layout from "../components/Layout";

export default function ProfilePage() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <Layout>
      <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md">
        <div className="flex items-center mb-4">
          <div className="w-16 h-16 rounded-full bg-blue-500 text-white flex items-center justify-center text-2xl font-bold">
            {user?.name?.[0]}
          </div>
          <div className="ml-4">
            <h2 className="text-xl font-bold">{user?.name}</h2>
            <p className="text-gray-500">{user?.email}</p>
            <p className="text-gray-400 text-sm">{user?.role}</p>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-2">Account Details</h3>
          <p><span className="font-bold">Name:</span> {user?.name}</p>
          <p><span className="font-bold">Email:</span> {user?.email}</p>
          <p><span className="font-bold">Joined:</span> {new Date(user?.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
    </Layout>
  );
}
