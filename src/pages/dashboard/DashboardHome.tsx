import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import DataTable from "@/components/ui/DataTable";

// 🔹 Stats (can later come from API)
const stats = [
  {
    title: "Total Schools",
    value: "24",
    change: "+4 this month",
    status: "up",
  },
  {
    title: "Active Users",
    value: "1,200",
    change: "+12%",
    status: "up",
  },
  {
    title: "Revenue",
    value: "$12,000",
    change: "-3%",
    status: "down",
  },
];

// 🔹 Table Data
const tableData = [
  { name: "Green Valley School", users: 120, status: "Active" },
  { name: "Bright Future Academy", users: 80, status: "Inactive" },
  { name: "Unity High School", users: 200, status: "Active" },
];

// 🔹 Columns
const columns = [
  { header: "School Name", accessor: "name" as const },
  { header: "Users", accessor: "users" as const },
  {
    header: "Status",
    accessor: "status" as const,
    cell: (row: any) => (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium ${
          row.status === "Active"
            ? "bg-green-100 text-green-600"
            : "bg-red-100 text-red-600"
        }`}
      >
        {row.status}
      </span>
    ),
  },
];

// 🔹 Animation variants
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const card = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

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

      {/* 🔥 Stats Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            variants={card}
            whileHover={{ scale: 1.04 }}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-gray-500 text-sm">{stat.title}</h3>

              {/* 🔥 Badge */}
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  stat.status === "up"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {stat.change}
              </span>
            </div>

            <p className="text-3xl font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* 🔥 Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button className="bg-blue-600 text-white p-4 rounded-xl hover:bg-blue-700 transition">
          ➕ Add New School
        </button>
        <button className="bg-green-600 text-white p-4 rounded-xl hover:bg-green-700 transition">
          👤 Manage Users
        </button>
        <button className="bg-purple-600 text-white p-4 rounded-xl hover:bg-purple-700 transition">
          📊 View Reports
        </button>
      </div>

      {/* 🔥 Table */}
      <div className="bg-white p-6 rounded-xl shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Recent Schools</h2>

          {/* 🔹 Small badge */}
          <span className="text-xs bg-gray-100 px-3 py-1 rounded-full">
            {tableData.length} schools
          </span>
        </div>

        <DataTable data={tableData} columns={columns} />
      </div>

    </div>
  );
};

export default DashboardHome;