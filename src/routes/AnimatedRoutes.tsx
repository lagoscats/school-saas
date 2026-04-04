import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import ProtectedRoute from "@/routes/ProtectedRoute";

import MainLayout from "@/layouts/MainLayout";
import DashboardLayout from "@/layouts/DashboardLayout";

/* Public Pages */
import Home from "@/pages/public/Home";
import Login from "@/pages/public/Login";
import About from "@/pages/public/About";
import Pricing from "@/pages/public/Pricing";
import Features from "@/pages/public/Features";

/* Dashboard Pages */
import DashboardHome from "@/pages/dashboard/DashboardHome";
import Schools from "@/pages/dashboard/Schools";

/* Optional 404 Page */
import NotFound from "@/pages/public/NotFound";

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        
        {/* ✅ PUBLIC ROUTES WITH MAIN LAYOUT */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/features" element={<Features />} />
        </Route>

        {/* ✅ PROTECTED DASHBOARD ROUTES */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute requiredRoles={["super_admin", "school_admin"]}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="schools" element={<Schools />} />
        </Route>

        {/* ✅ 404 FALLBACK */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </AnimatePresence>
  );
};

export default AnimatedRoutes;