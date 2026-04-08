import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSettings,
  FiUser,
  FiBell,
  FiLock,
  FiDatabase,
} from "react-icons/fi";

const tabs = [
  { id: "general", label: "General", icon: <FiSettings /> },
  { id: "account", label: "Account", icon: <FiUser /> },
  { id: "notifications", label: "Notifications", icon: <FiBell /> },
  { id: "security", label: "Security", icon: <FiLock /> },
  { id: "system", label: "System", icon: <FiDatabase /> },
];

const PlatformSettings = () => {
  const [activeTab, setActiveTab] = useState("general");

  const [form, setForm] = useState({
    platformName: "",
    supportEmail: "",
    timezone: "",
    emailNotifications: true,
    darkMode: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSave = () => {
    console.log("Saved settings:", form);
    alert("Settings saved successfully!");
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  const tabContent = {
    general: (
      <div className="space-y-4">
        <input
          name="platformName"
          placeholder="Platform Name"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        />

        <input
          name="supportEmail"
          placeholder="Support Email"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        />

        <select
          name="timezone"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        >
          <option value="">Select Timezone</option>
          <option value="GMT">GMT</option>
          <option value="WAT">WAT</option>
          <option value="EST">EST</option>
        </select>
      </div>
    ),

    account: (
      <div className="space-y-4">
        <p className="text-sm text-gray-500">
          Manage your account preferences and profile-related settings.
        </p>
        <input
          placeholder="Change Email"
          className="w-full border p-3 rounded-lg"
        />
        <input
          type="password"
          placeholder="Change Password"
          className="w-full border p-3 rounded-lg"
        />
      </div>
    ),

    notifications: (
      <div className="space-y-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="emailNotifications"
            checked={form.emailNotifications}
            onChange={handleChange}
          />
          Email Notifications
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="darkMode"
            checked={form.darkMode}
            onChange={handleChange}
          />
          Dark Mode
        </label>
      </div>
    ),

    security: (
      <div className="space-y-4">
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
      </div>
    ),

    system: (
      <div className="space-y-4">
        <p className="text-sm text-gray-500">
          System-level configurations and environment settings.
        </p>

        <div className="p-4 bg-gray-50 rounded-lg border">
          <p className="text-sm">Database Status: <span className="text-green-600">Connected</span></p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg border">
          <p className="text-sm">API Status: <span className="text-green-600">Operational</span></p>
        </div>
      </div>
    ),
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      transition={{ duration: 0.4 }}
      className="p-6 space-y-6"
    >
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <FiSettings /> Platform Settings
      </h1>

      <div className="flex flex-col md:flex-row gap-6">

        {/* Sidebar Tabs */}
        <div className="md:w-1/4 bg-white rounded-xl shadow p-4 space-y-2">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 w-full px-4 py-2 rounded-lg text-sm transition ${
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
        <div className="flex-1 bg-white rounded-xl shadow p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {tabContent[activeTab as keyof typeof tabContent]}
            </motion.div>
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

export default PlatformSettings;