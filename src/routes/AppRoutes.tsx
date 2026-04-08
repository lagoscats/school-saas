import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "@/pages/public/Home";
import Login from "@/pages/public/Login";
import Register from "@/pages/public/Register";

import DashboardLayout from "@/layouts/DashboardLayout";
import DashboardHome from "@/pages/dashboard/DashboardHome";
import Schools from "@/pages/dashboard/Schools";
import Users from "@/pages/dashboard/Users";

import Admissions from "@/pages/public/Admissions";
import SchoolPortal from "@/pages/public/SchoolPortal";

import ProtectedRoute from "@/routes/ProtectedRoute";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ✅ Public Admissions routes (OUTSIDE dashboard) */}
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/admissions/:slug" element={<SchoolPortal />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="schools" element={<Schools />} />
          <Route path="users" element={<Users />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<div>Page Not Found</div>} />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;