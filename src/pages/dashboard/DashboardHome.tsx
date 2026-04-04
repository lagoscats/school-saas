import { motion } from "framer-motion";
import { useState } from "react";
import DataTable from "@/components/ui/DataTable";
import { useAuth } from "@/contexts/AuthContext";

const stats = [
  { title: "Total Schools", value: "24" },
  { title: "Active Users", value: "1,200" },
  { title: "Revenue", value: "$12,000" },
];

const tableData = [
  { name: "Green Valley School", users: 120, status: "Active" },
  { name: "Bright Future Academy", users: 80, status: "Inactive" },
  { name: "Unity High School", users: 200, status: "Active" },
];

// ✅ FIX: strict typing
const columns = [
  { header: "School Name", accessor: "name" as const },
  { header: "Users", accessor: "users" as const },
  { header: "Status", accessor: "status" as const },
];

const DashboardHome = () => {
  const { roles } = useAuth();

  const isSuperAdmin = roles?.includes("super_admin");

  if (!isSuperAdmin) {
    return (
      <div className="p-6 text-red-500 font-medium">
        🚫 Unauthorized Access
      </div>
    );
  }

  
  const handleSuccess = () => {
    console.log("✅ School added successfully");

    // 🔥 later: refetch schools here
  };

  return (
    <div className="space-y-8">

      {/* 🔹 Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Dashboard Overview</h1>
          <p className="text-gray-500 text-sm">
            Welcome back! Here's what's happening.
          </p>
        </div>
      </div>

        

      {/* 🔹 Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            className="bg-white p-6 rounded-xl shadow"
          >
            <h3 className="text-gray-500 text-sm">{stat.title}</h3>
            <p className="text-2xl font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* 🔹 Table */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">Recent Schools</h2>
        <DataTable data={tableData} columns={columns} />
      </div>
    </div>
  );
};

export default DashboardHome;