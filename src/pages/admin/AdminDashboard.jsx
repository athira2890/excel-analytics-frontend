import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Dashboard, Group, Description, AccountCircle } from "@mui/icons-material";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [counts, setCounts] = useState({ users: 0, files: 0 });

  // 🔹 Fetch dashboard stats
  useEffect(() => {
    const fetchCounts = async () => {
      const token = localStorage.getItem("token");
      if (!token) return navigate("/login");

      try {
        const res = await axios.get("http://localhost:5000/api/admin/stats", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCounts(res.data);
      } catch (err) {
        console.error("Error fetching stats:", err);
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
        }
      }
    };
    fetchCounts();
  }, [navigate]);

  // 🔹 Sidebar menu items
  const menuItems = [
    { text: "Dashboard", icon: <Dashboard sx={{ color: "#6B46C1" }} />, route: "/admin/dashboard" },
    { text: "Files", icon: <Description sx={{ color: "#6B46C1" }} />, route: "/admin/files" },
    { text: "Users", icon: <Group sx={{ color: "#6B46C1" }} />, route: "/admin/users" },
    { text: "Profile", icon: <AccountCircle sx={{ color: "#6B46C1" }} />, route: "/admin/profile" },
  ];

  return (
    <Box sx={{ display: "flex", backgroundColor: "#F5F3FF", minHeight: "100vh" }}>
      {/* 🔹 Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: 220,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: 220,
            boxSizing: "border-box",
            backgroundColor: "#F0EFFF",
            borderRight: "1px solid #E0E0E0",
          },
        }}
      >
        <Typography
          variant="h6"
          align="center"
          sx={{
            fontWeight: "bold",
            color: "#6B46C1",
            mt: 2,
            mb: 1,
            fontFamily: "Poppins",
          }}
        >
          Admin Panel
        </Typography>
        <Divider />

        {/* 🔹 Sidebar menu */}
        <List>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.text}
              onClick={() => navigate(item.route)}
              sx={{ "&:hover": { backgroundColor: "#EAE6FF" } }}
            >
              {item.icon}
              <ListItemText primary={item.text} sx={{ ml: 1, color: "#333", fontWeight: 500 }} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      {/* 🔹 Main Dashboard Content */}
      <Box component="main" sx={{ flexGrow: 1, p: 4 }}>
        <Typography
          variant="h5"
          sx={{ color: "#4B0082", fontWeight: "bold", mb: 3, fontFamily: "Poppins" }}
        >
          Welcome, Admin 👋
        </Typography>

        {/* 🔹 Dashboard Stats */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
            maxWidth: 700,
            margin: "auto",
          }}
        >
          <Card sx={{ backgroundColor: "#EAE6FF", boxShadow: 3, borderRadius: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ color: "#6B46C1", fontWeight: "bold", mb: 1 }}>
                Total Users
              </Typography>
              <Typography variant="h4" color="#512DA8">
                {counts.users}
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ backgroundColor: "#EAE6FF", boxShadow: 3, borderRadius: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ color: "#6B46C1", fontWeight: "bold", mb: 1 }}>
                Uploaded Files
              </Typography>
              <Typography variant="h4" color="#1976D2">
                {counts.files}
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}
