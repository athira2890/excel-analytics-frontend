// src/components/AdminSidebarMUI.jsx
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  IconButton,
  Typography,
  Box,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";

const menuItems = [
  { text: "Dashboard", path: "/admin/dashboard" },
  { text: "Users", path: "/admin/users" },
  { text: "History", path: "/admin/history" },
  { text: "Profile", path: "/admin/profile" },
];

export default function AdminSidebarMUI() {
  const [open, setOpen] = useState(true);

  const toggleDrawer = () => setOpen(!open);

  return (
    <>
      {/* Toggle button */}
      <IconButton
        onClick={toggleDrawer}
        sx={{
          position: "fixed",
          top: 10,
          left: 10,
          zIndex: 1300,
          background: "#1976d2",
          color: "#fff",
          "&:hover": { background: "#1565c0" },
        }}
      >
        {open ? <ChevronLeftIcon /> : <MenuIcon />}
      </IconButton>

      {/* Drawer sidebar */}
      <Drawer
        variant="persistent"
        open={open}
        sx={{
          width: 240,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: 240,
            boxSizing: "border-box",
            backgroundColor: "#1976d2",
            color: "#fff",
          },
        }}
      >
        <Box sx={{ padding: 2 }}>
          <Typography variant="h6">Admin Panel</Typography>
        </Box>
        <Divider sx={{ backgroundColor: "rgba(255,255,255,0.3)" }} />
        <List>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.text}
              component={NavLink}
              to={item.path}
              sx={{
                color: "#fff",
                "&.active": {
                  backgroundColor: "rgba(255,255,255,0.2)",
                },
                "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
              }}
            >
              <ListItemText primary={item.text} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </>
  );
}
