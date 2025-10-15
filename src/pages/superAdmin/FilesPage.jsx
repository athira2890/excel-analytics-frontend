// src/pages/superadmin/FilesPage.jsx
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  TablePagination,
  TextField,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function FilesPage() {
  const [files, setFiles] = useState([]);
  const [filteredFiles, setFilteredFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchFiles = async () => {
      const token = localStorage.getItem("token");
      if (!token) return navigate("/superadmin/login");

      try {
        const res = await axios.get(
          "http://localhost:5000/api/superadmin/files",
          { headers: { Authorization: `Bearer ${token}` } }
        );

        console.log("FILES RESPONSE:", res.data);
        setFiles(res.data);
        setFilteredFiles(res.data);
      } catch (err) {
        console.error("Error fetching files:", err);
        setError("Failed to fetch files. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchFiles();
  }, [navigate]);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    const filtered = files.filter(
      (file) =>
        file.name?.toLowerCase().includes(value.toLowerCase()) ||
        file.email?.toLowerCase().includes(value.toLowerCase()) ||
        file.role?.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredFiles(filtered);
  };

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress sx={{ color: "#6A5ACD" }} />
      </Box>
    );

  if (error)
    return (
      <Typography color="error" sx={{ textAlign: "center", mt: 10 }}>
        {error}
      </Typography>
    );

  return (
    <Box sx={{ p: 4, minHeight: "100vh", backgroundColor: "#F5F3FF" }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold", color: "#4B0082" }}>
        All Users / Files
      </Typography>

      <TextField
        placeholder="Search by name, email or role"
        variant="outlined"
        fullWidth
        value={search}
        onChange={handleSearch}
        sx={{ mb: 3, backgroundColor: "#EAE6FF", borderRadius: 1 }}
      />

      <TableContainer component={Paper} sx={{ boxShadow: 3 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#E6E0FF" }}>
              <TableCell sx={{ fontWeight: "bold", color: "#6A5ACD" }}>#</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#6A5ACD" }}>Name</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#6A5ACD" }}>Email</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#6A5ACD" }}>Role</TableCell>
            </TableRow>
          </TableHead>
         <TableBody>
  {filteredFiles
    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
    .map((file, index) => (
      <TableRow key={file._id} sx={{ "&:hover": { backgroundColor: "#F0EFFF" } }}>
        <TableCell>{page * rowsPerPage + index + 1}</TableCell>
        <TableCell>{file.uploadedBy?.name || "N/A"}</TableCell>
        <TableCell>{file.uploadedBy?.email || "N/A"}</TableCell>
        <TableCell>{file.uploadedBy?.role || "N/A"}</TableCell>
      </TableRow>
    ))}
</TableBody>


        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredFiles.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 15]}
        sx={{
          mt: 2,
          "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows": {
            color: "#4B0082",
          },
          "& .MuiTablePagination-select": { color: "#4B0082" },
        }}
      />
    </Box>
  );
}
