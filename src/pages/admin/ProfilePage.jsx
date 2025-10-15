// src/pages/admin/ProfilePage.jsx
import React, { useEffect, useState } from "react";
import { Box, Typography, Card, CardContent, CircularProgress } from "@mui/material";
import axios from "axios";

export default function ProfilePage() {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/admin/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAdmin(res.data);
      } catch (err) {
        console.error("Failed to fetch admin info:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAdmin();
  }, []);

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress sx={{ color: "#6A5ACD" }} />
      </Box>
    );

  if (!admin)
    return (
      <Typography variant="h6" color="error" sx={{ mt: 4, textAlign: "center" }}>
        Failed to load admin info
      </Typography>
    );

  return (
    <Box
      sx={{
        p: 4,
        backgroundColor: "#F5F3FF",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <Card
        sx={{
          backgroundColor: "#EAE6FF",
          borderRadius: 3,
          boxShadow: 6,
          width: 400,
          mt: 6,
        }}
      >
        <CardContent sx={{ textAlign: "center" }}>
          <Typography
            variant="h5"
            sx={{
              color: "#4B0082",
              fontWeight: "bold",
              mb: 3,
              fontFamily: "Poppins",
            }}
          >
            Admin Profile
          </Typography>
          <Typography
            variant="h6"
            sx={{ color: "#6A5ACD", fontWeight: "bold", mb: 2 }}
          >
            {admin.name}
          </Typography>
          <Typography sx={{ mb: 1 }}>
            <strong>Email:</strong> {admin.email}
          </Typography>
          <Typography sx={{ mb: 1 }}>
            <strong>Role:</strong> {admin.role}
          </Typography>
          <Typography sx={{ mb: 1 }}>
            <strong>Joined:</strong>{" "}
            {new Date(admin.createdAt).toLocaleDateString()}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
