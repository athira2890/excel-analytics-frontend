// src/pages/user/AnalysisHistory.jsx
import React, { useEffect, useState } from "react";
import axios from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function AnalysisHistory() {
  const [analyses, setAnalyses] = useState([]);
  const navigate = useNavigate();

  // Fetch all saved analyses of logged-in user
  const fetchAnalyses = async () => {
    try {
      const res = await axios.get("/analysis");
      setAnalyses(res.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to load history");
    }
  };

  useEffect(() => {
    fetchAnalyses();
  }, []);

  // Delete one analysis
  const deleteAnalysis = async (id) => {
    if (!window.confirm("Are you sure you want to delete this analysis?")) return;
    try {
      await axios.delete(`/analysis/${id}`);
      setAnalyses(analyses.filter(a => a._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete analysis");
    }
  };

  // Reopen analysis in dashboard
  const openInDashboard = (analysis) => {
    localStorage.setItem("savedAnalysis", JSON.stringify(analysis));
    navigate("/user/dashboard");
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Saved Analyses</h2>

      {analyses.length === 0 ? (
        <p>No saved analyses found.</p>
      ) : (
        <div className="grid gap-3">
          {analyses.map((a) => (
            <div
              key={a._id}
              className="p-4 border rounded shadow-sm bg-white flex justify-between items-center"
            >
              <div>
                <div className="font-semibold">{a.file?.filename || "Unnamed File"}</div>
                <div className="text-sm text-gray-600">
                  X: {a.xAxis} | Y: {a.yAxis} | Chart: {a.chartType}
                </div>
                <div className="text-xs text-gray-500">
                  Saved on: {new Date(a.createdAt).toLocaleString()}
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => openInDashboard(a)}
                  className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                >
                  Load
                </button>
                <button
                  onClick={() => deleteAnalysis(a._id)}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
