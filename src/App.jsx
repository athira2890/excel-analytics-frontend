// src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Layouts
import AdminLayout from "./components/AdminLayout";
import UserLayout from "./components/UserLayout";
import SuperadminLayout from "./components/SuperAdminLayout";

// ---------- Public Pages ----------
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ChooseRole from "./pages/ChooseRole";
import SuperadminLogin from "./pages/superadmin/SuperadminLogin";

// ---------- User Pages ----------
import UserDashboard from "./pages/user/UserDashboard";
import UploadExcel from "./pages/user/UploadExcel";
import UploadHistory from "./pages/user/UploadHistory";
import UserProfile from "./pages/user/Profile";
import AnalysisHistory from "./pages/user/AnalysisHistory";

// ---------- Admin Pages ----------
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminFilesPage from "./pages/admin/FilesPage";
import AdminUsersPage from "./pages/admin/UsersPage";
import AdminProfilePage from "./pages/admin/ProfilePage";
import EditUser from "./pages/admin/EditUser";

// ---------- Superadmin Pages ----------
import SuperadminDashboard from "./pages/superadmin/SuperadminDashboard";
import SuperadminHistory from "./pages/superadmin/SuperadminHistory";
import SuperadminProfile from "./pages/superadmin/SuperadminProfile";
import SuperadminUsersPage from "./pages/superadmin/UsersPage";
import SuperadminAdminsPage from "./pages/superadmin/AdminsPage";
import SuperadminFilesPage from "./pages/superadmin/FilesPage";
import RegisterAdmin from "./pages/superadmin/RegisterAdmin";

// ---------- ProtectedRoute ----------
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/choose-role" element={<ChooseRole />} />
      <Route path="/superadmin/login" element={<SuperadminLogin />} />

      {/* User Routes */}
      <Route
        path="/user/*"
        element={
          <ProtectedRoute roles={["user"]}>
            <UserLayout>
              <Routes>
                <Route path="dashboard" element={<UserDashboard />} />
                <Route path="upload" element={<UploadExcel />} />
                <Route path="history" element={<UploadHistory />} />
                <Route path="analysis-history" element={<AnalysisHistory />} />
                <Route path="profile" element={<UserProfile />} />
                <Route path="*" element={<Navigate to="/user/dashboard" replace />} />
              </Routes>
            </UserLayout>
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute roles={["admin"]}>
            <AdminLayout>
              <Routes>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="files" element={<AdminFilesPage />} />
                <Route path="users" element={<AdminUsersPage />} />
                <Route path="users/edit/:id" element={<EditUser />} />
                <Route path="profile" element={<AdminProfilePage />} />
                <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
              </Routes>
            </AdminLayout>
          </ProtectedRoute>
        }
      />

      {/* Superadmin Routes */}
      <Route
        path="/superadmin/*"
        element={
          <ProtectedRoute roles={["superadmin"]}>
            <Routes>
              <Route path="dashboard" element={<SuperadminLayout><SuperadminDashboard /></SuperadminLayout>} />
              <Route path="history" element={<SuperadminLayout><SuperadminHistory /></SuperadminLayout>} />
              <Route path="profile" element={<SuperadminLayout><SuperadminProfile /></SuperadminLayout>} />
              <Route path="users" element={<SuperadminLayout><SuperadminUsersPage /></SuperadminLayout>} />
              <Route path="admins" element={<SuperadminLayout><SuperadminAdminsPage /></SuperadminLayout>} />
              <Route path="files" element={<SuperadminLayout><SuperadminFilesPage /></SuperadminLayout>} />
              <Route path="register-admin" element={<SuperadminLayout><RegisterAdmin /></SuperadminLayout>} />
              <Route path="*" element={<Navigate to="/superadmin/dashboard" replace />} />
            </Routes>
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
