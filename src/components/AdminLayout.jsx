// src/components/Layout.jsx
import React from "react";
import { Box, Drawer, List, ListItemButton, ListItemText, Divider, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Dashboard, Group, Description, AccountCircle } from "@mui/icons-material";

export default function Layout({ children }) {
  const navigate = useNavigate();

  const menuItems = [
    { text: "Dashboard", icon: <Dashboard sx={{ color: "#7B5FCF" }} />, route: "/admin/dashboard" },
    { text: "Files", icon: <Description sx={{ color: "#7B5FCF" }} />, route: "/admin/files" },
    { text: "Users", icon: <Group sx={{ color: "#7B5FCF" }} />, route: "/admin/users" },
    { text: "Profile", icon: <AccountCircle sx={{ color: "#7B5FCF" }} />, route: "/admin/profile" },
  ];

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#F7F3FF" }}>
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
          Admin Panel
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
      </Drawer>

      {/* Main content */}
      <Box component="main" sx={{ flexGrow: 1, p: 4 }}>
        {children}
      </Box>
    </Box>
  );
}
