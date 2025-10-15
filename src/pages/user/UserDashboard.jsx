import React, { useEffect, useState, useMemo, useRef } from "react";
import axiosInstance from "../../api/axios";
import * as XLSX from "xlsx"; // required if Excel data is directly processed here
import { Line, Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import { useNavigate } from "react-router-dom";
import UploadExcel from "./UploadExcel";


import {
  Dashboard,
  History,
  AccountCircle,
  Logout,
} from "@mui/icons-material";
import {
  Drawer,
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemText,
  Button,
  Divider,
} from "@mui/material";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

// ---------- 3D Bars ----------
function ThreeDBars({ labels, values, spacing = 1 }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += 0.2 * delta;
  });
  const max = Math.max(...values, 1);
  return (
    <group ref={groupRef} position={[-(labels.length - 1) * spacing / 2, 0, 0]}>
      {values.map((v, i) => (
        <group key={i} position={[i * spacing, (v / max) * 4 / 2, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.8, (v / max) * 4 + 0.05, 0.8]} />
            <meshStandardMaterial color={`hsl(${(i * 37) % 360},70%,55%)`} />
          </mesh>
          <Html position={[0, -0.45, 0]} center>
            <div style={{ fontSize: 12, whiteSpace: "nowrap" }}>{labels[i]}</div>
          </Html>
        </group>
      ))}
    </group>
  );
}

function ThreeDBarChart({ labels, values }) {
  const safeLabels = labels.slice(0, 60);
  const safeValues = values.slice(0, 60);
  const width = Math.max(6, safeLabels.length * 1.2);
  return (
    <div style={{ width: "100%", height: 420 }}>
      <Canvas shadows camera={{ position: [0, 5, width], fov: 45 }}>
        <ambientLight intensity={0.65} />
        <directionalLight position={[5, 10, 5]} intensity={0.9} castShadow />
        <ThreeDBars labels={safeLabels} values={safeValues} />
        <mesh rotation-x={-Math.PI / 2} position={[0, -0.001, 0]}>
          <planeGeometry args={[50, 50]} />
          <meshStandardMaterial color="#fafafa" />
        </mesh>
        <OrbitControls enablePan enableZoom enableRotate />
      </Canvas>
    </div>
  );
}

// ---------- Main ----------
export default function UserDashboard() {
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [xAxis, setXAxis] = useState("");
  const [yAxis, setYAxis] = useState("");
  const [chartType, setChartType] = useState("line");
  const [aiSummary, setAiSummary] = useState("");
  const [loadingSummary, setLoadingSummary] = useState(false);
  const chartRef = useRef(null);



  // Fetch recent files
useEffect(() => {
  const fetchFiles = async () => {
    try {
      const res = await axiosInstance.get("/excel/recent"); // token auto-added
      console.log("✅ Recent files response:", res.data);
      setFiles(res.data);
      if (res.data.length > 0) setSelectedFile(res.data[0]);
    } catch (err) {
      console.error("❌ Fetch recent files error:", err.response?.data || err.message);
    }
  };

  fetchFiles();
}, []);


  // ---------- AI Summary ----------
  useEffect(() => {
  const fetchAISummary = async () => {
    if (!selectedFile || !xAxis || !yAxis) {
      setAiSummary("");
      return;
    }

    setLoadingSummary(true);

    const numericValues = selectedFile.data
      .map((r) => Number(r[yAxis]))
      .filter((v) => !isNaN(v));

    let summary = "";

    try {
      // <-- Paste your fetch call here
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${import.meta.env.VITE_OPENAI_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [{
            role: "user",
            content: `Analyze this numeric data: ${numericValues.slice(0, 50).join(", ")}`
          }],
          max_tokens: 100,
        }),
      });

      const data = await response.json();
      summary = data.choices[0].message.content;
    } catch (err) {
      console.error("OpenAI fetch error:", err);
      // fallback analysis
      const min = Math.min(...numericValues);
      const max = Math.max(...numericValues);
      const avg = (numericValues.reduce((a, b) => a + b, 0) / numericValues.length).toFixed(2);
      const trend =
        numericValues.length >= 2
          ? numericValues[numericValues.length - 1] > numericValues[0]
            ? "an upward trend overall"
            : "a slight downward pattern"
          : "stable readings";
      summary = `⚠️ Mock summary: Based on dataset, values range between ${min} and ${max}, averaging ${avg}. Data shows ${trend}.`;
    }

    setAiSummary(summary);
    setLoadingSummary(false);
  };

  fetchAISummary();
}, [selectedFile, xAxis, yAxis]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const columns = useMemo(
    () => (selectedFile?.data?.length ? Object.keys(selectedFile.data[0]) : []),
    [selectedFile]
  );

  const build2DData = () => {
    if (!selectedFile || !xAxis || !yAxis) return null;
    const labels = selectedFile.data.map((r) => String(r[xAxis] || ""));
    const values = selectedFile.data.map((r) => Number(r[yAxis]) || 0);
    return {
      labels,
      datasets: [
        {
          label: `${yAxis} by ${xAxis}`,
          data: values,
          backgroundColor: labels.map((_, i) => `hsl(${(i * 37) % 360},70%,60%)`),
          borderColor: "rgba(75,192,192,1)",
          borderWidth: 1,
          tension: 0.3,
        },
      ],
    };
  };

  const chartData = build2DData();
  const get3DData = () => {
    if (!selectedFile || !xAxis || !yAxis) return { labels: [], values: [] };
    return {
      labels: selectedFile.data.map((r) => String(r[xAxis] || "")),
      values: selectedFile.data.map((r) => Number(r[yAxis]) || 0),
    };
  };

  const downloadCSV = () => {
    if (!selectedFile?.data?.length) return;
    const cols = Object.keys(selectedFile.data[0]);
    const rows = selectedFile.data.map((r) => cols.map((c) => `"${r[c] ?? ""}"`).join(","));
    const csv = [cols.join(","), ...rows].join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = `${selectedFile.filename || "data"}.csv`;
    link.click();
  };

  const downloadChart = () => {
    if (chartRef.current) {
      const url = chartRef.current.toBase64Image();
      const link = document.createElement("a");
      link.href = url;
      link.download = `${selectedFile.filename || "chart"}.png`;
      link.click();
    }
  };

  const menuItems = [
    { text: "Dashboard", icon: <Dashboard sx={{ color: "#6A5ACD" }} />, path: "/user/dashboard" },
    { text: "History", icon: <History sx={{ color: "#6A5ACD" }} />, path: "/user/history" },
    { text: "Profile", icon: <AccountCircle sx={{ color: "#6A5ACD" }} />, path: "/user/profile" },
  ];

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#F5F3FF" }}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: 220,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: 220,
            backgroundColor: "#F0EFFF",
            boxSizing: "border-box",
          },
        }}
      >
        <Typography
          variant="h6"
          align="center"
          sx={{
            mt: 2,
            mb: 1,
            color: "#6A5ACD",
            fontWeight: "bold",
            fontFamily: "Poppins",
          }}
        >
          User Panel
        </Typography>
        <Divider />
        <List>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.text}
              onClick={() => navigate(item.path)}
              sx={{ py: 1.2 }}
            >
              {item.icon}
              <ListItemText primary={item.text} sx={{ ml: 1, color: "#333" }} />
            </ListItemButton>
          ))}
        </List>
        <Box sx={{ mt: "auto", mb: 2, textAlign: "center" }}>
          <Button
            variant="contained"
            startIcon={<Logout />}
            sx={{
              backgroundColor: "#E57373",
              "&:hover": { backgroundColor: "#D32F2F" },
              width: "80%",
            }}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Box>
      </Drawer>

      {/* Main */}
      <Box component="main" sx={{ flexGrow: 1, p: 4 }}>
        <Typography
          variant="h5"
          sx={{
            color: "#4B0082",
            fontWeight: "bold",
            mb: 3,
            fontFamily: "Poppins",
          }}
        >
          User Dashboard
        </Typography>

        <UploadExcel onUploadSuccess={() => axios.get("/excel/recent").then((res) => setFiles(res.data))} />

        <Box sx={{ display: "flex", gap: 3, mt: 4 }}>
          {/* Recent Files */}
          <Box
            sx={{
              width: 260,
              backgroundColor: "#FFF",
              borderRadius: 2,
              p: 2,
              boxShadow: 2,
              height: "fit-content",
            }}
          >
            <Typography variant="subtitle1" sx={{ color: "#4B0082", mb: 1 }}>
              Recent Files
            </Typography>
            {files.length === 0 ? (
              <Typography color="text.secondary">No files uploaded</Typography>
            ) : (
              files.map((f) => (
                <Box
                  key={f._id}
                  onClick={() => setSelectedFile(f)}
                  sx={{
                    p: 1,
                    mb: 1,
                    borderRadius: 1,
                    cursor: "pointer",
                    backgroundColor:
                      selectedFile?._id === f._id ? "#EDE9FE" : "#F9F9FF",
                    "&:hover": { backgroundColor: "#EDE9FE" },
                  }}
                >
                  <Typography sx={{ fontSize: 14, color: "#4B0082" }}>{f.filename}</Typography>
                  <Typography sx={{ fontSize: 12, color: "gray" }}>{new Date(f.uploadedAt).toLocaleString()}</Typography>
                </Box>
              ))
            )}
          </Box>

          {/* Chart + AI */}
          <Box
            sx={{
              flexGrow: 1,
              backgroundColor: "#FFF",
              borderRadius: 2,
              p: 3,
              boxShadow: 3,
            }}
          >
            {selectedFile ? (
              <>
                <Typography variant="h6" sx={{ color: "#4B0082", mb: 2 }}>
                  {selectedFile.filename}
                </Typography>

                <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                  <select value={xAxis} onChange={(e) => setXAxis(e.target.value)} className="border rounded-lg p-2">
                    <option value="">X Axis</option>
                    {columns.map((c) => <option key={c}>{c}</option>)}
                  </select>
                  <select value={yAxis} onChange={(e) => setYAxis(e.target.value)} className="border rounded-lg p-2">
                    <option value="">Y Axis</option>
                    {columns.map((c) => <option key={c}>{c}</option>)}
                  </select>
                  <select value={chartType} onChange={(e) => setChartType(e.target.value)} className="border rounded-lg p-2">
                    <option value="line">Line</option>
                    <option value="bar">Bar</option>
                    <option value="pie">Pie</option>
                    <option value="3d">3D Bar</option>
                  </select>
                </Box>

                {chartType === "3d" ? (
                  <ThreeDBarChart {...get3DData()} />
                ) : chartData ? (
                  chartType === "line" ? (
                    <Line ref={chartRef} data={chartData} />
                  ) : chartType === "bar" ? (
                    <Bar ref={chartRef} data={chartData} />
                  ) : (
                    <Pie ref={chartRef} data={chartData} />
                  )
                ) : (
                  <Typography>Select X & Y to render chart</Typography>
                )}

                <Box sx={{ mt: 3, display: "flex", gap: 2 }}>
                  <Button variant="contained" sx={{ backgroundColor: "#6D28D9" }} onClick={downloadCSV}>Download CSV</Button>
                  {chartType !== "3d" && <Button variant="contained" sx={{ backgroundColor: "#3B82F6" }} onClick={downloadChart}>Download PNG</Button>}
                </Box>

                {/* ---------- AI Summary Box ---------- */}
                <Box sx={{ mt: 3, p: 2, borderRadius: 2, backgroundColor: "#EDE9FE" }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: "bold", color: "#6A0DAD", mb: 1 }}>
                    AI Summary
                  </Typography>
                  {loadingSummary ? (
                    <Typography color="#4B0082">Generating summary...</Typography>
                  ) : (
                    <Typography>{aiSummary || "No numeric data available."}</Typography>
                  )}
                </Box>

              </>
            ) : (
              <Typography>Select a file to view chart</Typography>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
