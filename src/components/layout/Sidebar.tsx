import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";
import PageWrapper from "@/components/animations/PageWrapper";
import { motion } from "framer-motion";

import {
  FiHome,
  FiUsers,
  FiSettings,
  FiMenu,
  FiChevronsLeft,
  FiBook,
  FiUser,
  FiLogOut,
  FiDollarSign,
} from "react-icons/fi";

const Sidebar = () => {
  const { roles, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const navigate = useNavigate();

  const isSuperAdmin = roles?.includes("super_admin");
  const isSchoolAdmin = roles?.includes("school_admin");

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
      isActive
        ? "bg-blue-100 text-blue-600 font-medium"
        : "text-gray-600 hover:bg-gray-100"
    }`;

  const handleLogout = async () => {
    if (loggingOut) return;

    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (!confirmLogout) return;

    try {
      setLoggingOut(true);
      await logout();

      // optional: redirect to login/home after logout
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
      alert("Logout failed. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  const navItemVariants = {
    hover: { scale: 1.03 },
    tap: { scale: 0.97 },
  };

  return (
    <PageWrapper>
      <div
        className={`h-screen bg-white border-r flex flex-col justify-between transition-all duration-300 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        {/* 🔹 Top */}
        <div>
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            {!collapsed && (
              <h2 className="text-xl font-bold leading-tight">
                <span>SkyForge</span>
                  <br />
                <span className="text-blue-600">Technologies</span>
              </h2>)}

            <button
              onClick={() => setCollapsed(!collapsed)}
              className="text-gray-500 hover:text-black transition"
            >
              {collapsed ? <FiMenu /> : <FiChevronsLeft />}
            </button>
          </div>

          {/* Navigation */}
          <nav className="p-3 space-y-2">

            {/* HOME LINK (NEW) */}
            <motion.div variants={navItemVariants} whileHover="hover" whileTap="tap">
              <NavLink to="/" className={linkClass}>
                <FiHome />
                {!collapsed && <span>Home</span>}
              </NavLink>
            </motion.div>

            {/* Dashboard */}
            <motion.div variants={navItemVariants} whileHover="hover" whileTap="tap">
              <NavLink to="/dashboard" className={linkClass}>
                <FiHome />
                {!collapsed && <span>Dashboard</span>}
              </NavLink>
            </motion.div>

            {/* SUPER ADMIN */}
            {isSuperAdmin && (
              <>
                {!collapsed && (
                  <p className="text-xs text-gray-400 mt-4 mb-1 px-2">
                    MANAGEMENT
                  </p>
                )}

                <motion.div variants={navItemVariants} whileHover="hover" whileTap="tap">
                  <NavLink to="/dashboard/schools" className={linkClass}>
                    <FiBook />
                    {!collapsed && <span>Schools</span>}
                  </NavLink>
                </motion.div>

                <motion.div
                  variants={navItemVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
  <NavLink
    to="/dashboard/users"
    className={({ isActive }) =>
      `${linkClass({ isActive })} flex items-center gap-3`
    }
  >
    <FiUsers />
    {!collapsed && <span>Users</span>}
  </NavLink>
</motion.div>

                <motion.div variants={navItemVariants} whileHover="hover" whileTap="tap">
                  <NavLink to="/dashboard/settings" className={linkClass}>
                    <FiSettings />
                    {!collapsed && <span>Platform Settings</span>}
                  </NavLink>
                </motion.div>
              </>
            )}

            {/* SCHOOL ADMIN */}
            {isSchoolAdmin && (
              <>
                {!collapsed && (
                  <p className="text-xs text-gray-400 mt-4 mb-1 px-2">
                    SCHOOL
                  </p>
                )}

                <motion.div variants={navItemVariants} whileHover="hover" whileTap="tap">
                  <NavLink to="/dashboard/students" className={linkClass}>
                    <FiUsers />
                    {!collapsed && <span>Students</span>}
                  </NavLink>
                </motion.div>

                <motion.div variants={navItemVariants} whileHover="hover" whileTap="tap">
                  <NavLink to="/dashboard/classes" className={linkClass}>
                    <FiBook />
                    {!collapsed && <span>Classes</span>}
                  </NavLink>
                </motion.div>

                <motion.div variants={navItemVariants} whileHover="hover" whileTap="tap">
                  <NavLink to="/dashboard/finance" className={linkClass}>
                    <FiDollarSign />
                    {!collapsed && <span>Finance</span>}
                  </NavLink>
                </motion.div>
              </>
            )}
          </nav>
        </div>

        {/* 🔹 Bottom */}
        <div className="p-3 border-t space-y-2">

          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <NavLink to="/dashboard/profile" className={linkClass}>
              <FiUser />
              {!collapsed && <span>Profile</span>}
            </NavLink>
          </motion.div>

          <motion.button
            onClick={handleLogout}
            whileHover={{ scale: loggingOut ? 1 : 1.03 }}
            whileTap={{ scale: loggingOut ? 1 : 0.97 }}
            disabled={loggingOut}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm w-full transition ${
              loggingOut
                ? "text-gray-400 cursor-not-allowed"
                : "text-red-500 hover:bg-red-50"
            }`}
          >
            <FiLogOut />
            {!collapsed && (
              <span>{loggingOut ? "Logging out..." : "Logout"}</span>
            )}
          </motion.button>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Sidebar;