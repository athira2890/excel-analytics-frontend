// src/pages/LoginPage.jsx
import React, { useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Fade,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      const { token, user } = res.data;
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      // Role-based redirect
      if (user.role === "admin") navigate("/admin/dashboard");
      else if (user.role === "superadmin") navigate("/superadmin/dashboard");
      else navigate("/user/dashboard");
    } catch (err) {
      console.error("Login error:", err);
      setError(err.response?.data?.msg || "Login failed");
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
        background: "linear-gradient(135deg, #E6E6FA 0%, #D8BFD8 100%)", // lavender theme
        p: 2,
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
            sx={{ mb: 3, textAlign: "center", color: "#6A0DAD" }}
          >
            Login
          </Typography>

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

          {error && (
            <Typography sx={{ color: "red", mb: 2 }}>{error}</Typography>
          )}

          <Button
            variant="contained"
            fullWidth
            onClick={handleLogin}
            disabled={loading}
            sx={{
              mb: 2,
              background: "#6A0DAD",
              "&:hover": { background: "#7B1FA2" },
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </Button>

          <Button
            variant="outlined"
            fullWidth
            sx={{
              color: "#6A0DAD",
              borderColor: "#6A0DAD",
              "&:hover": { borderColor: "#7B1FA2", background: "#F0E6FF" },
            }}
            onClick={() => navigate("/register")}
          >
            Back to Register
          </Button>
        </Paper>
      </Fade>
    </Box>
  );
}
