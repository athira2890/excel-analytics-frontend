// =================== ExcelChart.jsx ===================
import React, { useEffect, useState } from "react";
import axios from "axios";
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
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";

// Register Chart.js elements
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function ExcelChart() {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);

  // Fetch uploaded Excel files from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/excel")
      .then((res) => setFiles(res.data))
      .catch((err) => console.error("Failed to fetch files:", err));
  }, []);

  // If no file selected, show list of files
  if (!selectedFile) {
    return (
      <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded shadow">
        <h2 className="text-2xl font-bold mb-4">Select a file to see chart</h2>
        <ul>
          {files.length === 0 ? (
            <p>No files uploaded yet.</p>
          ) : (
            files.map((f) => (
              <li key={f._id} className="mb-2">
                <button
                  className="text-blue-500 hover:underline"
                  onClick={() => setSelectedFile(f)}
                >
                  {f.filename}
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    );
  }

  // Generate chart data dynamically (first two numeric columns)
  const keys = Object.keys(selectedFile.data[0] || {});
  const labels = selectedFile.data.map((_, i) => `Row ${i + 1}`);
  const dataValues = keys.slice(0, 2).map((key) =>
    selectedFile.data.map((row) => Number(row[key]) || 0)
  );

  const chartData = {
    labels,
    datasets: dataValues.map((values, idx) => ({
      label: keys[idx],
      data: values,
      borderColor: idx === 0 ? "blue" : "green",
      backgroundColor: idx === 0 ? "rgba(0,0,255,0.2)" : "rgba(0,128,0,0.2)",
    })),
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: selectedFile.filename },
    },
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">{selectedFile.filename} Chart</h2>

      {/* Bar Chart */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Bar Chart</h3>
        <Bar data={chartData} options={chartOptions} />
      </div>

      {/* Line Chart */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Line Chart</h3>
        <Line data={chartData} options={chartOptions} />
      </div>

      {/* Back Button */}
      <button
        onClick={() => setSelectedFile(null)}
        className="mt-4 bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-900"
      >
        Back
      </button>
    </div>
  );
}
