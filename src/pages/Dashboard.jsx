import React, { useState } from "react";
import UploadHistory from "./UploadHistory";
import ExcelChart from "./ExcelChart";

function Dashboard() {
  const [selectedFileId, setSelectedFileId] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <header className="max-w-6xl mx-auto mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800">
          Excel Analytics Dashboard
        </h1>
        <p className="text-gray-600 mt-2">
          Upload your Excel files and visualize data with charts
        </p>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Upload History Card */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <UploadHistory onSelectFile={(id) => setSelectedFileId(id)} />
        </div>

        {/* Excel Chart Card */}
        {selectedFileId && (
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <ExcelChart fileId={selectedFileId} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto mt-12 text-center text-gray-500">
        &copy; 2025 Excel Analytics Platform. All rights reserved.
      </footer>
    </div>
  );
}

export default Dashboard;
