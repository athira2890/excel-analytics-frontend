// src/pages/user/UploadHistory.jsx
import React, { useEffect, useState } from "react";
import axios from "../../api/axios"; // axios instance with JWT
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Divider,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function UploadHistory() {
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRecentFiles = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get("/excel/recent");
      const arr = Array.isArray(res.data) ? res.data : res.data.files || [];
      setFiles(arr);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to fetch recent files");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecentFiles();
    const interval = setInterval(fetchRecentFiles, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#F5F3FF", p: 3 }}>
      {/* Top Navigation Bar */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
          p: 2,
          borderRadius: 2,
          backgroundColor: "#EDE9FE",
          boxShadow: 2,
        }}
      >
        <Box sx={{ display: "flex", gap: 3 }}>
          <Button onClick={() => navigate("/user/dashboard")} sx={{ color: "#4B0082" }}>
            🏠 Dashboard
          </Button>
          <Button onClick={() => navigate("/user/history")} sx={{ color: "#4B0082", fontWeight: "bold" }}>
            📄 Upload History
          </Button>
          <Button onClick={() => navigate("/user/profile")} sx={{ color: "#4B0082" }}>
            👤 Profile
          </Button>
        </Box>
        <Button
          onClick={handleLogout}
          variant="contained"
          sx={{ backgroundColor: "#9333EA", "&:hover": { backgroundColor: "#7E22CE" } }}
        >
          🚪 Logout
        </Button>
      </Box>

      {/* Main Title */}
      <Typography variant="h5" sx={{ color: "#4B0082", fontWeight: "bold", mb: 3 }}>
        Upload History
      </Typography>

      {/* Error / Loading */}
      {error && (
        <Typography sx={{ color: "red", mb: 2, p: 1, borderRadius: 1, backgroundColor: "#FDEDED" }}>
          {error}
        </Typography>
      )}
      {loading && (
        <Typography sx={{ color: "#6A0DAD", mb: 2 }}>Loading recent uploads...</Typography>
      )}

      {/* Upload History Table */}
      {files.length === 0 ? (
        <Typography sx={{ color: "#4B0082", fontWeight: "medium" }}>No files uploaded yet.</Typography>
      ) : (
        <TableContainer
          component={Paper}
          sx={{
            boxShadow: 3,
            borderRadius: 2,
            backgroundColor: "#F0EFFF",
          }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#D8B4FE" }}>
                <TableCell sx={{ fontWeight: "bold", color: "#4B0082" }}>Filename</TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "#4B0082" }}>Uploaded At</TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "#4B0082", textAlign: "center" }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {files.map((file, idx) => (
                <TableRow
                  key={file._id}
                  sx={{
                    backgroundColor: idx % 2 === 0 ? "#EDE9FE" : "#F3E8FF",
                    "&:hover": { backgroundColor: "#D8B4FE" },
                  }}
                >
                  <TableCell>{file.filename || file.originalName}</TableCell>
                  <TableCell>{new Date(file.uploadedAt).toLocaleString()}</TableCell>
                  <TableCell align="center">
                    <Button
                      variant="contained"
                      sx={{ backgroundColor: "#6D28D9", "&:hover": { backgroundColor: "#5B21B6" } }}
                      onClick={() => window.open(`/api/excel/${file._id}`, "_blank")}
                    >
                      VIEW
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}

