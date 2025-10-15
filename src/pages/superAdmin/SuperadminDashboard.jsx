// src/pages/superadmin/SuperAdminDashboard.jsx
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Dashboard,
  Group,
  AdminPanelSettings,
  Description,
  PersonAdd,
  History,
  AccountCircle,
  Logout,
} from "@mui/icons-material";

export default function SuperAdminDashboard() {
  const navigate = useNavigate();
  const [counts, setCounts] = useState({ users: 0, admins: 0, files: 0 });

  useEffect(() => {
    const fetchCounts = async () => {
      const token = localStorage.getItem("token"); // get JWT token
      if (!token) return navigate("/superadmin/login"); // redirect if no token

      try {
        const res = await axios.get(
          "http://localhost:5000/api/superadmin/stats",
          { headers: { Authorization: `Bearer ${token}` } } // include token
        );
        setCounts(res.data);
      } catch (err) {
        console.error("Error fetching stats:", err);
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/superadmin/login");
        }
      }
    };

    fetchCounts();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/superadmin/login");
  };

  const menuItems = [
    { text: "Dashboard", icon: <Dashboard sx={{ color: "#6A5ACD" }} /> },
    { text: "Users", icon: <Group sx={{ color: "#6A5ACD" }} /> },
    { text: "Admins", icon: <AdminPanelSettings sx={{ color: "#6A5ACD" }} /> },
    { text: "Files", icon: <Description sx={{ color: "#6A5ACD" }} /> },
    { text: "Register Admin", icon: <PersonAdd sx={{ color: "#6A5ACD" }} /> },
    { text: "History", icon: <History sx={{ color: "#6A5ACD" }} /> },
    { text: "Profile", icon: <AccountCircle sx={{ color: "#6A5ACD" }} /> },
  ];

  return (
    <Box sx={{ display: "flex", backgroundColor: "#F5F3FF", minHeight: "100vh" }}>
      {/* Sidebar */}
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
            color: "#6A5ACD",
            mt: 2,
            mb: 1,
            fontFamily: "Poppins",
          }}
        >
          Superadmin Panel
        </Typography>
        <Divider />

        {/* Clickable Menu */}
        <List>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.text}
              onClick={() => {
                switch (item.text) {
                  case "Dashboard":
                    navigate("/superadmin/dashboard");
                    break;
                  case "Users":
                    navigate("/superadmin/users");
                    break;
                  case "Admins":
                    navigate("/superadmin/admins");
                    break;
                  case "Files":
                    navigate("/superadmin/files");
                    break;
                  case "Register Admin":
                    navigate("/superadmin/register-admin");
                    break;
                  case "History":
                    navigate("/superadmin/history");
                    break;
                  case "Profile":
                    navigate("/superadmin/profile");
                    break;
                  default:
                    break;
                }
              }}
            >
              {item.icon}
              <ListItemText
                primary={item.text}
                sx={{ ml: 1, color: "#333", fontWeight: 500 }}
              />
            </ListItemButton>
          ))}
        </List>

        <Box sx={{ mt: "auto", mb: 2, textAlign: "center" }}>
          <Button
            variant="contained"
            startIcon={<Logout />}
            sx={{
              backgroundColor: "#E57373",
              "&:hover": { backgroundColor: "#D32F2F" },
              width: "80%",
            }}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Box>
      </Drawer>

      {/* Main Content */}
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
          Welcome, Superadmin 👋
        </Typography>

        {/* Dashboard Stats */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
            maxWidth: 700,
            margin: "auto",
          }}
        >
          <Card
            sx={{
              backgroundColor: "#EAE6FF",
              boxShadow: 3,
              borderRadius: 2,
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  color: "#6A5ACD",
                  fontWeight: "bold",
                  mb: 1,
                }}
              >
                Total Users
              </Typography>
              <Typography variant="h4" color="#512DA8">
                {counts.users}
              </Typography>
            </CardContent>
          </Card>

          <Card
            sx={{
              backgroundColor: "#EAE6FF",
              boxShadow: 3,
              borderRadius: 2,
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  color: "#6A5ACD",
                  fontWeight: "bold",
                  mb: 1,
                }}
              >
                Total Admins
              </Typography>
              <Typography variant="h4" color="#388E3C">
                {counts.admins}
              </Typography>
            </CardContent>
          </Card>

          <Card
            sx={{
              backgroundColor: "#EAE6FF",
              boxShadow: 3,
              borderRadius: 2,
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  color: "#6A5ACD",
                  fontWeight: "bold",
                  mb: 1,
                }}
              >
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
