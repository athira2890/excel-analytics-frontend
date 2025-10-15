// src/components/SuperadminSidebar.jsx
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Box, Typography, List, ListItemButton, ListItemText, Divider, Button } from "@mui/material";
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

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

   const menuItems = [
  { text: "Dashboard", path: "/superadmin/dashboard", icon: <Dashboard /> },
  { text: "Users", path: "/superadmin/users", icon: <Group /> },
  { text: "Admins", path: "/superadmin/admins", icon: <AdminPanelSettings /> },
  { text: "Files", path: "/superadmin/files", icon: <Description /> },
  { text: "Register Admin", path: "/superadmin/registerAdmin", icon: <PersonAdd /> },
  { text: "History", path: "/superadmin/history", icon: <History /> },
  { text: "Profile", path: "/superadmin/profile", icon: <AccountCircle /> },
];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/superadmin/login");
  };

  return (
    <Box sx={{ width: 220, flexShrink: 0, display: "flex", flexDirection: "column", height: "100vh", bgcolor: "#F0EFFF", borderRight: "1px solid #E0E0E0" }}>
      <Typography variant="h6" align="center" sx={{ fontWeight: "bold", color: "#6A5ACD", mt: 2, mb: 1, fontFamily: "Poppins" }}>
        Superadmin Panel
      </Typography>
      <Divider />
      <List sx={{ flex: 1 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.text}
            selected={location.pathname === item.path}
            onClick={() => navigate(item.path)}
          >
            {item.icon}
            <ListItemText primary={item.text} sx={{ ml: 1, color: "#333", fontWeight: 500 }} />
          </ListItemButton>
        ))}
      </List>

      <Box sx={{ mb: 2, textAlign: "center" }}>
        <Button
          variant="contained"
          startIcon={<Logout />}
          sx={{ backgroundColor: "#E57373", "&:hover": { backgroundColor: "#D32F2F" }, width: "80%" }}
          onClick={handleLogout}
        >
          Logout
        </Button>
      </Box>
    </Box>
  );
}
