// src/pages/admin/FilesPage.jsx
import React, { useEffect, useState } from "react";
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
  CircularProgress,
  IconButton,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import axios from "axios";

export default function FilesPage() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFiles = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.get("http://localhost:5000/api/admin/files", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFiles(res.data); // should be an array
    } catch (err) {
      console.error("Error fetching files:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this file?")) return;
    const token = localStorage.getItem("token");
    try {
      await axios.delete(`http://localhost:5000/api/admin/files/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFiles(files.filter((f) => f._id !== id));
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const handleEdit = (file) => {
    alert(`Edit file: ${file.originalName} (mock function, implement API as needed)`);
  };

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress color="secondary" />
      </Box>
    );

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" sx={{ mb: 2, color: "#5E35B1", fontWeight: "bold" }}>
        All Uploaded Files
      </Typography>
      <Typography variant="body1" sx={{ mb: 3, color: "#7E57C2" }}>
        This is where you can manage or view uploaded files.
      </Typography>

      {files.length === 0 ? (
        <Typography>No files uploaded yet.</Typography>
      ) : (
        <TableContainer component={Paper} sx={{ backgroundColor: "#F3E5F5" }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#E1BEE7" }}>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell align="center">File Name</TableCell>
                <TableCell align="center">Uploaded By</TableCell>
                <TableCell align="center">Date</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
           <TableBody>
  {files.map((file, index) => (
    <TableRow key={file._id} hover>
      <TableCell>{index + 1}</TableCell>
      <TableCell align="center">{file.originalName}</TableCell>
      <TableCell align="center">{file.uploadedBy?.name || "Unknown"}</TableCell>
      <TableCell align="center">
        {new Date(file.uploadedAt).toLocaleDateString()}
      </TableCell>
      <TableCell align="center">
        <IconButton
          color="error"
          onClick={() => handleDelete(file._id)}
        >
          <Delete />
        </IconButton>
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
