import { useEffect, useRef, useState } from "react";
import { FiSearch, FiBell, FiUser, FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

const Topbar = () => {
  const { profile, logout } = useAuth();
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [showNotif, setShowNotif] = useState(false);
  const [showUser, setShowUser] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  const handleSearch = () => {
    if (!query.trim()) return;
    navigate(`/dashboard/search?q=${encodeURIComponent(query)}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch();
  };

  // ✅ Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        notifRef.current &&
        !notifRef.current.contains(e.target as Node)
      ) {
        setShowNotif(false);
      }

      if (
        userRef.current &&
        !userRef.current.contains(e.target as Node)
      ) {
        setShowUser(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex items-center justify-between bg-white px-4 md:px-6 py-3 shadow relative">

      {/* 🔍 Search */}
      <div className="flex items-center bg-gray-100 px-3 py-2 rounded-lg w-full max-w-md">
        <FiSearch className="text-gray-400 mr-2" />

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search..."
          className="bg-transparent outline-none w-full text-sm"
        />

        <button
          onClick={handleSearch}
          className="ml-2 px-3 py-1 text-xs bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Search
        </button>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5 relative">

        {/* 🔔 Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotif(!showNotif)}
            className="relative"
          >
            <FiBell size={20} />

            {/* Badge */}
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] px-1.5 rounded-full">
              3
            </span>
          </button>

          <AnimatePresence>
            {showNotif && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-3 w-72 bg-white shadow-xl rounded-xl p-4 z-50"
              >
                <p className="text-sm font-semibold mb-3">Notifications</p>

                <div className="space-y-2 max-h-60 overflow-y-auto">
                  <div className="text-xs p-2 bg-gray-50 rounded">
                    New school added successfully
                  </div>
                  <div className="text-xs p-2 bg-gray-50 rounded">
                    User registration completed
                  </div>
                  <div className="text-xs p-2 bg-gray-50 rounded">
                    System update available
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 👤 User Menu */}
        <div className="relative" ref={userRef}>
          <button
            onClick={() => setShowUser(!showUser)}
            className="flex items-center gap-2"
          >
            <div className="w-9 h-9 bg-blue-500 text-white flex items-center justify-center rounded-full">
              {profile?.email?.charAt(0).toUpperCase()}
            </div>
          </button>

          <AnimatePresence>
            {showUser && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-3 w-56 bg-white shadow-xl rounded-xl z-50 overflow-hidden"
              >
                <div className="p-4 border-b">
                  <p className="text-sm font-medium truncate">
                    {profile?.email}
                  </p>
                  <p className="text-xs text-gray-400 capitalize">
                    {profile?.role}
                  </p>
                </div>

                <button
                  onClick={() => navigate("/dashboard/profile")}
                  className="flex items-center gap-2 w-full px-4 py-3 hover:bg-gray-100 text-sm transition"
                >
                  <FiUser /> Profile
                </button>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 w-full px-4 py-3 hover:bg-gray-100 text-sm text-red-500 transition"
                >
                  <FiLogOut /> Logout
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Topbar;