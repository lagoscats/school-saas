import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { roles = [] } = useAuth(); // ✅ prevent undefined crash
  const { user, logout } = useAuth();
const navigate = useNavigate();

const handleLogout = async () => {
  await logout();
  navigate("/login");
};

  const isAdmin =
    roles.includes("super_admin") || roles.includes("school_admin");

  // ✅ Centralized navigation config (matches App.tsx)
  const navItems = [
    { path: "/", label: "Home" },
    { path: "/features", label: "Features" },
    { path: "/pricing", label: "Pricing" },
    { path: "/about", label: "About" },
  ];

  const navLink = (path: string, label: string) => {
    const isActive = location.pathname === path;

    return (
      <Link
        to={path}
        onClick={() => setIsOpen(false)} // ✅ close mobile menu
        className={`relative transition ${
          isActive
            ? "text-blue-600"
            : "text-gray-600 hover:text-blue-600"
        }`}
      >
        {label}

        {isActive && (
          <motion.div
            layoutId="underline"
            className="absolute left-0 -bottom-1 h-[2px] w-full bg-blue-600"
          />
        )}
      </Link>
    );
  };

  {user && (
  <button
    onClick={logout}
    className="px-4 py-2 text-sm rounded-lg border hover:bg-gray-100"
  >
    Logout
  </button>
)}

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

        {/* Logo */}
        <div className="flex flex-col">
          <Link to="/" className="text-xl font-bold tracking-tight">
            SkyForge <span className="text-blue-600">Technologies</span>
          </Link>
          <span className="text-[10px] text-gray-500">
            Powering the future of school management 🚀
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => navLink(item.path, item.label))}

          {/* Admin only */}
          {isAdmin && navLink("/dashboard", "Dashboard")}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="px-4 py-2 text-sm rounded-lg border border-gray-300 hover:bg-gray-100 transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="px-4 py-2 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition shadow"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col gap-1"
        >
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden px-4 pb-4 space-y-3 bg-white border-t border-gray-200"
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className="block"
              >
                {item.label}
              </Link>
            ))}

{user && (
  <button
    onClick={handleLogout}
    className="px-4 py-2 text-sm rounded-lg border hover:bg-gray-100"
  >
    Logout
  </button>
)}
            <Link
              to="/dashboard/schools"
              onClick={() => setIsOpen(false)}
              className="block"
            >
              Schools
            </Link>

            {isAdmin && (
              <Link
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className="block"
              >
                Dashboard
              </Link>
            )}

            <div className="flex gap-3 pt-3">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="flex-1 text-center px-4 py-2 border rounded-lg"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="flex-1 text-center px-4 py-2 bg-blue-600 text-white rounded-lg"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;