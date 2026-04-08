import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import About from "@/pages/public/About";
import Contact from "@/pages/public/Contact";
import Features from "@/pages/public/Features";
import Pricing from "@/pages/public/Pricing";

import Home from "@/pages/public/Home";
import Login from "@/pages/public/Login";
import Register from "@/pages/public/Register";
import Profile from "@/pages/public/Profile";

import SchoolWebsite from "@/components/schools/SchoolWebsite"; // ✅ ADD THIS

import MainLayout from "@/layouts/MainLayout";
import DashboardLayout from "@/layouts/DashboardLayout";

import DashboardHome from "@/pages/dashboard/DashboardHome";
import Schools from "@/pages/dashboard/Schools";
import Users from "@/pages/dashboard/Users";
import PlatformSettings from "@/pages/dashboard/PlatformSettings";

import ProtectedRoute from "@/routes/ProtectedRoute";

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>

        {/* ================= PUBLIC ROUTES ================= */}
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="features" element={<Features />} />
          <Route path="pricing" element={<Pricing />} />

          {/* ✅ ADD THIS ROUTE */}
          <Route path="schools/:slug" element={<SchoolWebsite />} />
        </Route>

        {/* ================= DASHBOARD ROUTES ================= */}
        <Route
          path="dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="schools" element={<Schools />} />
          <Route path="users" element={<Users />} />
          <Route path="settings" element={<PlatformSettings />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        {/* ================= FALLBACK ================= */}
        <Route path="*" element={<div className="p-6 text-center">Page Not Found</div>} />

      </Routes>
    </AnimatePresence>
  );
};

export default AnimatedRoutes;