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

export default function SuperadminHistory() {
  const [history, setHistory] = useState([]);
  const [filteredHistory, setFilteredHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      const token = localStorage.getItem("token");
      if (!token) return; // handle redirect if needed

      try {
        const res = await axios.get("http://localhost:5000/api/superadmin/users", {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log("HISTORY RESPONSE:", res.data);
        setHistory(res.data);
        setFilteredHistory(res.data);
      } catch (err) {
        console.error("Error fetching history:", err);
        setError("Failed to fetch history. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    const filtered = history.filter(
      (item) =>
        item.name.toLowerCase().includes(value.toLowerCase()) ||
        item.email.toLowerCase().includes(value.toLowerCase()) ||
        item.role.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredHistory(filtered);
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
    <Box sx={{ p: 4, backgroundColor: "#F5F3FF", minHeight: "100vh" }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold", color: "#4B0082" }}>
        User / Admin History
      </Typography>

      <TextField
        placeholder="Search by name, email, or role"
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
            {filteredHistory
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((item, index) => (
                <TableRow key={item._id} sx={{ "&:hover": { backgroundColor: "#F0EFFF" } }}>
                  <TableCell>{page * rowsPerPage + index + 1}</TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell>{item.role}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredHistory.length}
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
