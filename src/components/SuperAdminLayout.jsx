// src/components/SuperadminLayout.jsx
import React from "react";
import { Box, Typography, Divider, List, ListItemButton, ListItemText, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Dashboard, Group, AdminPanelSettings, Description, PersonAdd, History, AccountCircle, Logout } from "@mui/icons-material";

const SuperadminLayout = ({ children }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/superadmin/login");
  };

  const menuItems = [
    { text: "Dashboard", path: "/superadmin/dashboard", icon: <Dashboard sx={{ color: "#6A5ACD" }} /> },
    { text: "Users", path: "/superadmin/users", icon: <Group sx={{ color: "#6A5ACD" }} /> },
    { text: "Admins", path: "/superadmin/admins", icon: <AdminPanelSettings sx={{ color: "#6A5ACD" }} /> },
    { text: "Files", path: "/superadmin/files", icon: <Description sx={{ color: "#6A5ACD" }} /> },
    { text: "Register Admin", path: "/superadmin/register-admin", icon: <PersonAdd sx={{ color: "#6A5ACD" }} /> },
    { text: "History", path: "/superadmin/history", icon: <History sx={{ color: "#6A5ACD" }} /> },
    { text: "Profile", path: "/superadmin/profile", icon: <AccountCircle sx={{ color: "#6A5ACD" }} /> },
  ];

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#F5F3FF" }}>
      {/* Sidebar */}
      <Box
        sx={{
          width: 220,
          flexShrink: 0,
          backgroundColor: "#F0EFFF",
          borderRight: "1px solid #E0E0E0",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography variant="h6" align="center" sx={{ fontWeight: "bold", color: "#6A5ACD", mt: 2, mb: 1, fontFamily: "Poppins" }}>
          Superadmin Panel
        </Typography>
        <Divider />
        <List>
          {menuItems.map((item) => (
            <ListItemButton key={item.text} onClick={() => navigate(item.path)}>
              {item.icon}
              <ListItemText primary={item.text} sx={{ ml: 1, color: "#333", fontWeight: 500 }} />
            </ListItemButton>
          ))}
        </List>
        <Box sx={{ mt: "auto", mb: 2, textAlign: "center" }}>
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

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, p: 4 }}>
        {children}
      </Box>
    </Box>
  );
};

export default SuperadminLayout;
