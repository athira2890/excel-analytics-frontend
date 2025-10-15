import React, { useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import { Line, Bar, Pie, Doughnut, Radar } from "react-chartjs-2";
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
  RadialLinearScale,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  RadialLinearScale
);

export default function AnalyzeFile() {
  const location = useLocation();
  const { rows = [], filename = "Uploaded File" } = location.state || {};
  const [xAxis, setXAxis] = useState("");
  const [yAxis, setYAxis] = useState("");
  const [chartType, setChartType] = useState("Line");

  const chartRef = useRef(null);

  if (!rows || rows.length === 0) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-bold">No data available</h2>
        <p>Please upload a file first.</p>
      </div>
    );
  }

  const columns = Object.keys(rows[0]);
  const chartData = {
    labels: rows.map((r) => r[xAxis]),
    datasets: [
      {
        label: `${yAxis} by ${xAxis}`,
        data: rows.map((r) => Number(r[yAxis]) || 0),
        borderColor: "rgba(75,192,192,1)",
        backgroundColor: "rgba(75,192,192,0.4)",
      },
    ],
  };
  const chartOptions = { responsive: true, plugins: { legend: { position: "top" } } };

  const renderChart = () => {
    switch (chartType) {
      case "Bar": return <Bar ref={chartRef} data={chartData} options={chartOptions} />;
      case "Pie": return <Pie ref={chartRef} data={chartData} options={chartOptions} />;
      case "Doughnut": return <Doughnut ref={chartRef} data={chartData} options={chartOptions} />;
      case "Radar": return <Radar ref={chartRef} data={chartData} options={chartOptions} />;
      default: return <Line ref={chartRef} data={chartData} options={chartOptions} />;
    }
  };

  // ✅ Download function
  const handleDownload = () => {
    if (!chartRef.current) return;
    const chartInstance = chartRef.current.canvas;
    const url = chartInstance.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = `${filename}-${chartType}-chart.png`;
    link.click();
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <div className="max-w-4xl mx-auto bg-white shadow p-6 rounded-lg">
        <h1 className="text-2xl font-bold text-center mb-6">Analyze File</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <select value={xAxis} onChange={(e) => setXAxis(e.target.value)} className="border rounded p-2">
            <option value="">X-Axis</option>
            {columns.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>

          <select value={yAxis} onChange={(e) => setYAxis(e.target.value)} className="border rounded p-2">
            <option value="">Y-Axis</option>
            {columns.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>

          <select value={chartType} onChange={(e) => setChartType(e.target.value)} className="border rounded p-2">
            <option>Line</option>
            <option>Bar</option>
            <option>Pie</option>
            <option>Doughnut</option>
            <option>Radar</option>
          </select>
        </div>

        <div className="bg-gray-50 border p-4 rounded-lg flex flex-col items-center">
          {xAxis && yAxis ? (
            <>
              {renderChart()}
              <button
                onClick={handleDownload}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Download Chart
              </button>
            </>
          ) : (
            <p className="text-gray-500 text-center">Select X, Y, and Chart Type to display</p>
          )}
        </div>
      </div>
    </div>
  );
}
