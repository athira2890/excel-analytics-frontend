// src/pages/superadmin/AdminsPage.jsx
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import SuperadminSidebar from "../../components/SuperadminSidebar";

export default function AdminsPage() {
  const navigate = useNavigate();
  const [admins, setAdmins] = useState([]);

  useEffect(() => {
    const fetchAdmins = async () => {
      const token = localStorage.getItem("token");
      if (!token) return navigate("/superadmin/login");

      try {
        const res = await axios.get("http://localhost:5000/api/superadmin/admins", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAdmins(res.data);
      } catch (err) {
        console.error("Error fetching admins:", err);
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/superadmin/login");
        }
      }
    };

    fetchAdmins();
  }, [navigate]);

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#F5F3FF" }}>
      <SuperadminSidebar />

      <Box component="main" sx={{ flexGrow: 1, p: 4 }}>
        <Typography
          variant="h5"
          sx={{
            color: "#4B0082",
            fontWeight: "bold",
            mb: 3,
            fontFamily: "Poppins",
          }}
        >
          All Admins
        </Typography>

        <Card sx={{ backgroundColor: "#EAE6FF", p: 2, borderRadius: 2 }}>
          <CardContent>
            <TableContainer component={Paper} sx={{ boxShadow: "none" }}>
              <Table>
                <TableHead sx={{ backgroundColor: "#F0EFFF" }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: "bold", color: "#6A5ACD" }}>Name</TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#6A5ACD" }}>Email</TableCell>
                    <TableCell sx={{ fontWeight: "bold", color: "#6A5ACD" }}>Role</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {admins.map((admin, index) => (
                    <TableRow key={index} sx={{ "&:hover": { backgroundColor: "#F8F4FF" } }}>
                      <TableCell>{admin.name}</TableCell>
                      <TableCell>{admin.email}</TableCell>
                      <TableCell>{admin.role}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
