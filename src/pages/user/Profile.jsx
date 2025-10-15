import React, { useState, useEffect } from "react";
import { Box, Typography, TextField, Button, Divider } from "@mui/material";
import axios from "../../api/axios";

export default function UserProfile() {
  const [user, setUser] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);
  }, []);

  const handleChange = (e) => {
    setUser((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await axios.put("/user/profile", user);
      setUser(res.data);
      localStorage.setItem("user", JSON.stringify(res.data));
      setMessage("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      setMessage("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        p: 4,
        maxWidth: 500,
        mx: "auto",
        mt: 6,
        borderRadius: 3,
        backgroundColor: "#EDE9FE", // lavender background
        boxShadow: 3,
      }}
    >
      <Typography variant="h5" sx={{ fontWeight: "bold", color: "#6A0DAD", mb: 2 }}>
        Profile
      </Typography>
      <Divider sx={{ mb: 3, borderColor: "#C4B5FD" }} />

      <TextField
        label="Name"
        name="name"
        value={user.name}
        onChange={handleChange}
        fullWidth
        sx={{ mb: 3, backgroundColor: "#F8F6FF", borderRadius: 1 }}
      />
      <TextField
        label="Email"
        name="email"
        value={user.email}
        onChange={handleChange}
        fullWidth
        sx={{ mb: 3, backgroundColor: "#F8F6FF", borderRadius: 1 }}
      />

      {message && (
        <Typography sx={{ mb: 2, color: message.includes("success") ? "green" : "red" }}>
          {message}
        </Typography>
      )}

      <Button
        variant="contained"
        fullWidth
        sx={{ backgroundColor: "#6A0DAD", "&:hover": { backgroundColor: "#4B0082" } }}
        onClick={handleSave}
        disabled={loading}
      >
        {loading ? "Saving..." : "Save Changes"}
      </Button>
    </Box>
  );
}

