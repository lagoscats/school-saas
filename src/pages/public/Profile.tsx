import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiUser, FiLock, FiSettings } from "react-icons/fi";

const tabs = [
  { id: "profile", label: "Profile", icon: <FiUser /> },
  { id: "security", label: "Security", icon: <FiLock /> },
  { id: "preferences", label: "Preferences", icon: <FiSettings /> },
];

const Profile = () => {
  const [activeTab, setActiveTab] = useState("profile");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    bio: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    console.log("Profile saved:", form);
    alert("Profile updated successfully!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-6 space-y-6"
    >
      <h1 className="text-2xl font-bold">My Profile</h1>

      <div className="flex flex-col md:flex-row gap-6">

        {/* Sidebar Tabs */}
        <div className="md:w-1/4 bg-white shadow rounded-xl p-4 space-y-2">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 w-full px-4 py-2 rounded-lg text-sm ${
                activeTab === tab.id
                  ? "bg-blue-100 text-blue-600 font-medium"
                  : "hover:bg-gray-100 text-gray-600"
              }`}
            >
              {tab.icon}
              {tab.label}
            </motion.button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 bg-white shadow rounded-xl p-6">
          <AnimatePresence mode="wait">

            {/* PROFILE TAB */}
            {activeTab === "profile" && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {/* Avatar */}
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold">
                    U
                  </div>
                  <div>
                    <button className="text-sm text-blue-600">
                      Change Avatar
                    </button>
                  </div>
                </div>

                <input
                  name="name"
                  placeholder="Full Name"
                  className="w-full border p-3 rounded-lg"
                  onChange={handleChange}
                />

                <input
                  name="email"
                  placeholder="Email"
                  className="w-full border p-3 rounded-lg"
                  onChange={handleChange}
                />

                <input
                  name="phone"
                  placeholder="Phone"
                  className="w-full border p-3 rounded-lg"
                  onChange={handleChange}
                />

                <textarea
                  name="bio"
                  placeholder="Short Bio"
                  className="w-full border p-3 rounded-lg"
                  rows={4}
                  onChange={handleChange}
                />
              </motion.div>
            )}

            {/* SECURITY TAB */}
            {activeTab === "security" && (
              <motion.div
                key="security"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <input
                  type="password"
                  placeholder="Current Password"
                  className="w-full border p-3 rounded-lg"
                />
                <input
                  type="password"
                  placeholder="New Password"
                  className="w-full border p-3 rounded-lg"
                />
                <input
                  type="password"
                  placeholder="Confirm New Password"
                  className="w-full border p-3 rounded-lg"
                />
              </motion.div>
            )}

            {/* PREFERENCES TAB */}
            {activeTab === "preferences" && (
              <motion.div
                key="preferences"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  Enable Email Notifications
                </label>

                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  Dark Mode
                </label>
              </motion.div>
            )}

          </AnimatePresence>

          {/* Save Button */}
          <div className="mt-6 flex justify-end">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSave}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg"
            >
              Save Changes
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Profile;