import { useState } from "react";
import { FiSearch, FiBell, FiUser, FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Topbar = () => {
  const { profile, logout } = useAuth();
  const navigate = useNavigate();

  const [showNotif, setShowNotif] = useState(false);
  const [showUser, setShowUser] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex items-center justify-between bg-white px-6 py-3 shadow">
      
      {/* 🔍 Search */}
      <div className="flex items-center bg-gray-100 px-3 py-2 rounded-lg w-1/3">
        <FiSearch className="text-gray-400 mr-2" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none w-full text-sm"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6 relative">

        {/* 🔔 Notifications */}
        <div className="relative">
          <button onClick={() => setShowNotif(!showNotif)}>
            <FiBell size={20} />
          </button>

          {showNotif && (
            <div className="absolute right-0 mt-2 w-64 bg-white shadow rounded-lg p-4">
              <p className="text-sm font-semibold mb-2">Notifications</p>
              <p className="text-xs text-gray-500">No new notifications</p>
            </div>
          )}
        </div>

        {/* 👤 Avatar */}
        <div className="relative">
          <button
            onClick={() => setShowUser(!showUser)}
            className="flex items-center gap-2"
          >
            <div className="w-9 h-9 bg-blue-500 text-white flex items-center justify-center rounded-full">
              {profile?.email?.charAt(0).toUpperCase()}
            </div>
          </button>

          {showUser && (
            <div className="absolute right-0 mt-2 w-52 bg-white shadow rounded-lg">
              <div className="p-3 border-b">
                <p className="text-sm font-medium">{profile?.email}</p>
                <p className="text-xs text-gray-400">{profile?.role}</p>
              </div>

              <button
                onClick={() => navigate("/dashboard/profile")}
                className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100 text-sm"
              >
                <FiUser /> Profile
              </button>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100 text-sm text-red-500"
              >
                <FiLogOut /> Logout
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Topbar;