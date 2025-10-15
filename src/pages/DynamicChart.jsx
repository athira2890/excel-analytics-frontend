import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function DynamicChart() {
  const [data, setData] = useState([]);
  const [xAxis, setXAxis] = useState("");
  const [yAxis, setYAxis] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/excel/recent");
        setData(res.data.data || []);
        if (res.data.data && res.data.data.length > 0) {
          const keys = Object.keys(res.data.data[0]);
          setXAxis(keys[0]);
          setYAxis(keys[1] || keys[0]);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const chartData = {
    labels: data.map((d) => d[xAxis]),
    datasets: [
      {
        label: yAxis,
        data: data.map((d) => d[yAxis]),
        backgroundColor: "rgba(139, 92, 246, 0.7)", // purple
      },
    ],
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    const canvas = document.getElementById("dynamicChart");
    link.href = canvas.toDataURL("image/png");
    link.download = "chart.png";
    link.click();
  };

  return (
    <div className="bg-white p-6 rounded shadow max-w-4xl mx-auto mt-10">
      <h2 className="text-2xl font-bold text-purple-800 mb-4">Dynamic Chart</h2>

      {/* Axis selectors */}
      <div className="flex gap-4 mb-4">
        <select
          value={xAxis}
          onChange={(e) => setXAxis(e.target.value)}
          className="border p-2 rounded"
        >
          {data[0] && Object.keys(data[0]).map((key) => (
            <option key={key} value={key}>{key}</option>
          ))}
        </select>

        <select
          value={yAxis}
          onChange={(e) => setYAxis(e.target.value)}
          className="border p-2 rounded"
        >
          {data[0] && Object.keys(data[0]).map((key) => (
            <option key={key} value={key}>{key}</option>
          ))}
        </select>
      </div>

      {/* Chart */}
      <Bar id="dynamicChart" data={chartData} />

      <button
        onClick={handleDownload}
        className="mt-4 px-4 py-2 bg-purple-700 text-white rounded hover:bg-purple-800"
      >
        Download Chart
      </button>
    </div>
  );
}
