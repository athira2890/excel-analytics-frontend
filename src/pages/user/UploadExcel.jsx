// src/pages/UploadExcel.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

export default function UploadExcel() {
  const [file, setFile] = useState(null);
  const [recentFiles, setRecentFiles] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const token = localStorage.getItem("token");

  const fetchRecentFiles = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/excel/recent",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setRecentFiles(res.data);
      console.log("✅ Recent files response:", res.data);
    } catch (err) {
      console.error("Error fetching recent files:", err);
      setError("Failed to fetch recent files");
    }
  };

  const handleUpload = async () => {
    if (!file) return setError("Please select a file");

    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post(
        "http://localhost:5000/api/excel/upload",
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setFile(null);
      setSuccess("File uploaded successfully!");
      setError("");
      fetchRecentFiles();
    } catch (err) {
      console.error("Upload failed:", err);
      setError("File upload failed");
      setSuccess("");
    }
  };

  useEffect(() => {
    if (token) fetchRecentFiles();
  }, [token]);

  return (
    <div style={{ fontFamily: "sans-serif", padding: "2rem", backgroundColor: "#f3e8ff", minHeight: "100vh" }}>
      <h1 style={{ color: "#7b61ff", marginBottom: "1rem" }}>Upload Excel</h1>

      <div style={{ marginBottom: "1rem" }}>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          style={{ padding: "0.5rem", borderRadius: "0.5rem" }}
        />
        <button
          onClick={handleUpload}
          style={{
            marginLeft: "1rem",
            padding: "0.5rem 1rem",
            backgroundColor: "#b291ff",
            border: "none",
            borderRadius: "0.5rem",
            color: "white",
            cursor: "pointer",
          }}
        >
          Upload
        </button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      <h2 style={{ color: "#7b61ff", marginTop: "2rem" }}>Recent Files</h2>
      {recentFiles.length === 0 ? (
        <p>No files uploaded</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {recentFiles.map((file) => (
            <li
              key={file._id}
              style={{
                backgroundColor: "#e8dfff",
                padding: "0.5rem",
                marginBottom: "0.5rem",
                borderRadius: "0.5rem",
              }}
            >
              {file.filename} - {new Date(file.createdAt).toLocaleString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

