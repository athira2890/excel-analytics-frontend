// src/components/UserLayout.jsx
import React from "react";
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Divider,
  Typography,
  Button,
} from "@mui/material";
import {
  Dashboard,
  History,
  AccountCircle,
  Logout,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function UserLayout({ children }) {
  const navigate = useNavigate();

  const menuItems = [
    { text: "Dashboard", icon: <Dashboard sx={{ color: "#7B5FCF" }} />, route: "/user/dashboard" },
    { text: "Upload History", icon: <History sx={{ color: "#7B5FCF" }} />, route: "/user/history" },
    { text: "Profile", icon: <AccountCircle sx={{ color: "#7B5FCF" }} />, route: "/user/profile" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#F5F3FF" }}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: 240,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: 240,
            boxSizing: "border-box",
            backgroundColor: "#EDE5FF",
            borderRight: "1px solid #D3C7F9",
            paddingTop: 2,
          },
        }}
      >
        <Typography
          variant="h6"
          align="center"
          sx={{
            fontWeight: "bold",
            color: "#6A5ACD",
            mb: 2,
            fontFamily: "Poppins",
            fontSize: 18,
          }}
        >
          User Panel
        </Typography>

        <Divider sx={{ borderColor: "#D3C7F9", mb: 2 }} />

        <List>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.text}
              onClick={() => navigate(item.route)}
              sx={{
                borderRadius: 1,
                mb: 1,
                "&:hover": { backgroundColor: "#D8CFFF" },
              }}
            >
              {item.icon}
              <ListItemText
                primary={item.text}
                sx={{
                  ml: 1,
                  color: "#4B0082",
                  fontWeight: 500,
                  fontFamily: "Poppins",
                }}
              />
            </ListItemButton>
          ))}
        </List>

        <Box sx={{ mt: "auto", mb: 2, textAlign: "center" }}>
          <Button
            variant="contained"
            startIcon={<Logout />}
            onClick={handleLogout}
            sx={{
              backgroundColor: "#E57373",
              "&:hover": { backgroundColor: "#D32F2F" },
              width: "80%",
              textTransform: "none",
              fontWeight: "bold",
              borderRadius: 2,
            }}
          >
            Logout
          </Button>
        </Box>
      </Drawer>

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 4,
          backgroundColor: "#F9F5FF",
          borderRadius: "0 0 0 20px",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
