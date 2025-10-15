import React, { useState, useEffect } from "react";
import { Box, TextField, Button, Typography, CircularProgress, Paper } from "@mui/material";
import axios from "axios";

export default function SuperadminProfile() {
  const [profile, setProfile] = useState({ name: "", email: "", role: "" });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/superadmin/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleUpdate = async () => {
    setError("");
    setSuccess("");
    setUpdating(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        "http://localhost:5000/api/superadmin/profile",
        { name: profile.name },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccess(res.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
    } finally {
      setUpdating(false);
    }
  };

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 12 }}>
        <CircularProgress sx={{ color: "#6A5ACD" }} />
      </Box>
    );

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
        backgroundColor: "#F5F3FF",
        p: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 5,
          borderRadius: 3,
          width: "100%",
          maxWidth: 500,
          bgcolor: "#FAF8FF",
          boxShadow: "0 4px 15px rgba(106, 90, 205, 0.2)",
        }}
      >
        <Typography
          variant="h5"
          sx={{ mb: 4, color: "#4B0082", fontWeight: 600, textAlign: "center" }}
        >
          Superadmin Profile
        </Typography>

        {error && (
          <Typography color="error" sx={{ mb: 2, textAlign: "center", fontWeight: 500 }}>
            {error}
          </Typography>
        )}
        {success && (
          <Typography color="success.main" sx={{ mb: 2, textAlign: "center", fontWeight: 500 }}>
            {success}
          </Typography>
        )}

        <TextField
          label="Name"
          variant="outlined"
          fullWidth
          value={profile.name || ""}
          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          sx={{
            mb: 3,
            backgroundColor: "#EAE6FF",
            borderRadius: 1,
            "& .MuiOutlinedInput-root": { "&:hover fieldset": { borderColor: "#6A5ACD" } },
          }}
        />
        <TextField
          label="Email"
          variant="outlined"
          fullWidth
          value={profile.email || ""}
          disabled
          sx={{
            mb: 3,
            backgroundColor: "#EAE6FF",
            borderRadius: 1,
          }}
        />
        <TextField
          label="Role"
          variant="outlined"
          fullWidth
          value={profile.role || ""}
          disabled
          sx={{
            mb: 4,
            backgroundColor: "#EAE6FF",
            borderRadius: 1,
          }}
        />

        <Button
          variant="contained"
          fullWidth
          sx={{
            backgroundColor: "#6A5ACD",
            "&:hover": { backgroundColor: "#4B0082" },
            py: 1.5,
            fontWeight: 600,
            fontSize: "1rem",
          }}
          onClick={handleUpdate}
          disabled={updating}
        >
          {updating ? <CircularProgress size={24} sx={{ color: "#fff" }} /> : "Update Name"}
        </Button>
      </Paper>
    </Box>
  );
}
