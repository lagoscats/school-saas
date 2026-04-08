import { useState } from "react";
import { motion } from "framer-motion";
import { FiSearch, FiUserPlus } from "react-icons/fi";

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Inactive";
};

const Users = () => {
  const [search, setSearch] = useState("");

  const [users] = useState<User[]>([
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      role: "school_admin",
      status: "Active",
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane@example.com",
      role: "teacher",
      status: "Inactive",
    },
    {
      id: "3",
      name: "Michael Brown",
      email: "michael@example.com",
      role: "student",
      status: "Active",
    },
  ]);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-6"
    >
      {/* 🔹 Header */}
      <motion.div
        variants={cardVariants}
        className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 bg-white p-5 rounded-xl shadow-sm"
      >
        <div>
          <h1 className="text-2xl font-bold">Users</h1>
          <p className="text-gray-500 text-sm">
            Manage platform users and roles
          </p>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          <FiUserPlus />
          Add User
        </button>
      </motion.div>

      {/* 🔍 Search */}
      <motion.div
        variants={cardVariants}
        className="flex items-center bg-white p-3 rounded-lg shadow-sm max-w-md"
      >
        <FiSearch className="text-gray-400 mr-2" />
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full outline-none text-sm"
        />
      </motion.div>

      {/* 📊 Users Grid (Responsive Cards) */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {filteredUsers.map((user) => (
          <motion.div
            key={user.id}
            variants={cardVariants}
            whileHover={{ scale: 1.03 }}
            className="bg-white p-5 rounded-xl shadow-sm border"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{user.name}</h3>
                <p className="text-sm text-gray-500">{user.email}</p>
              </div>

              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  user.status === "Active"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-500"
                }`}
              >
                {user.status}
              </span>
            </div>

            <div className="mt-3 text-sm text-gray-600">
              Role: <span className="font-medium">{user.role}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* 📋 Table View (Desktop) */}
      <motion.div
        variants={cardVariants}
        className="hidden md:block bg-white rounded-xl shadow-sm overflow-hidden"
      >
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{user.name}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3 capitalize">{user.role}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      user.status === "Active"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-500"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </motion.div>
  );
};

export default Users;