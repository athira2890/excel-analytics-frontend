// src/pages/Register.jsx
import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Fade,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  CircularProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); // default role
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async () => {
    if (!name || !email || !password || !role) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Use full backend URL (port 5000)
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
        role,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Role-based redirect
      if (res.data.user.role === "admin") navigate("/admin-dashboard");
      else if (res.data.user.role === "superadmin") navigate("/superadmin-dashboard");
      else navigate("/user-dashboard");
    } catch (err) {
      console.error("Register error:", err);
      setError(err.response?.data?.msg || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #E6E6FA 0%, #D8BFD8 100%)", // lavender gradient
        p: 2,
        fontFamily: "Poppins",
      }}
    >
      <Fade in={true} timeout={1000}>
        <Paper
          elevation={6}
          sx={{
            p: 4,
            maxWidth: 400,
            width: "100%",
            borderRadius: 3,
            background: "#F8F0FF",
          }}
        >
          <Typography
            variant="h4"
            sx={{ mb: 3, textAlign: "center", color: "#6A0DAD", fontWeight: "bold" }}
          >
            Register
          </Typography>

          {error && (
            <Typography color="error" sx={{ mb: 2, textAlign: "center" }}>
              {error}
            </Typography>
          )}

          <TextField
            label="Name"
            variant="outlined"
            fullWidth
            sx={{ mb: 2 }}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <TextField
            label="Email"
            type="email"
            variant="outlined"
            fullWidth
            sx={{ mb: 2 }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
            sx={{ mb: 2 }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel id="role-label">Choose Role</InputLabel>
            <Select
              labelId="role-label"
              value={role}
              label="Choose Role"
              onChange={(e) => setRole(e.target.value)}
            >
              <MenuItem value="user">User</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
              <MenuItem value="superadmin">Superadmin</MenuItem>
            </Select>
          </FormControl>

          <Button
            variant="contained"
            fullWidth
            onClick={handleRegister}
            disabled={loading}
            sx={{
              mb: 2,
              backgroundColor: "#6A0DAD",
              "&:hover": { backgroundColor: "#7B1FA2" },
            }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Register"}
          </Button>

          <Button
            variant="outlined"
            fullWidth
            sx={{
              color: "#6A0DAD",
              borderColor: "#6A0DAD",
              "&:hover": { borderColor: "#7B1FA2", background: "#F0E6FF" },
            }}
            onClick={() => navigate("/login")}
          >
            Back to Login
          </Button>
        </Paper>
      </Fade>
    </Box>
  );
}
