import React from "react";
import { Box, Typography, Button, Grid, Fade } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #E6E6FA 0%, #D8BFD8 100%)",
        p: 4,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top Buttons */}
      <Fade in={true} timeout={1000}>
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 6, gap: 2 }}>
          <Button
            variant="outlined"
            color="primary"
            onClick={() => navigate("/login")}
          >
            Login
          </Button>
          <Button
            variant="outlined"
            color="secondary"
            onClick={() => navigate("/register")}
          >
            Register
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate("/superadmin/login")}
          >
            Superadmin Login
          </Button>
        </Box>
      </Fade>

      {/* Hero Section */}
      <Grid container spacing={6} alignItems="center" justifyContent="center">
        <Grid item xs={12} md={8}>
          <Fade in={true} timeout={1500}>
            <Box>
              <Typography
                variant="h3"
                sx={{ fontWeight: 700, color: "#6A0DAD", mb: 2, textAlign: "center" }}
              >
                Excel Analytics Platform
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  mb: 4,
                  color: "#4B0082",
                  lineHeight: 1.6,
                  textAlign: "center",
                }}
              >
                Seamlessly analyze and visualize your Excel files. Get instant insights
                and dashboards in a neat, professional interface.
              </Typography>
            </Box>
          </Fade>
        </Grid>
      </Grid>
    </Box>
  );
}
