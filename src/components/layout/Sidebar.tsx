import { NavLink } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";
import PageWrapper from "@/components/animations/PageWrapper";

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

  const isSuperAdmin = roles?.includes("super_admin");
  const isSchoolAdmin = roles?.includes("school_admin");

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${
      isActive
        ? "bg-blue-100 text-blue-600 font-medium"
        : "text-gray-600 hover:bg-gray-100"
    }`;

  const handleLogout = async () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      await logout();
    }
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
              <h2 className="text-xl font-bold">SkyForge 🚀</h2>
            )}

            <button
              onClick={() => setCollapsed(!collapsed)}
              className="text-gray-500"
            >
              {collapsed ? <FiMenu /> : <FiChevronsLeft />}
            </button>
          </div>

          {/* Navigation */}
          <nav className="p-3 space-y-2">

            {/* Dashboard */}
            <NavLink to="/dashboard" className={linkClass}>
              <FiHome />
              {!collapsed && <span>Dashboard</span>}
            </NavLink>

            {/* SUPER ADMIN */}
            {isSuperAdmin && (
              <>
                {!collapsed && (
                  <p className="text-xs text-gray-400 mt-4 mb-1 px-2">
                    MANAGEMENT
                  </p>
                )}

                <NavLink to="/dashboard/schools" className={linkClass}>
                  <FiBook />
                  {!collapsed && <span>Schools</span>}
                </NavLink>

                <NavLink to="/dashboard/users" className={linkClass}>
                  <FiUsers />
                  {!collapsed && <span>Users</span>}
                </NavLink>

                <NavLink to="/dashboard/settings" className={linkClass}>
                  <FiSettings />
                  {!collapsed && <span>Platform Settings</span>}
                </NavLink>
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

                <NavLink to="/dashboard/students" className={linkClass}>
                  <FiUsers />
                  {!collapsed && <span>Students</span>}
                </NavLink>

                <NavLink to="/dashboard/classes" className={linkClass}>
                  <FiBook />
                  {!collapsed && <span>Classes</span>}
                </NavLink>

                <NavLink to="/dashboard/finance" className={linkClass}>
                  <FiDollarSign />
                  {!collapsed && <span>Finance</span>}
                </NavLink>
              </>
            )}
          </nav>
        </div>

        {/* 🔹 Bottom */}
        <div className="p-3 border-t space-y-2">

          <NavLink to="/dashboard/profile" className={linkClass}>
            <FiUser />
            {!collapsed && <span>Profile</span>}
          </NavLink>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-500 hover:bg-red-50 w-full"
          >
            <FiLogOut />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Sidebar;