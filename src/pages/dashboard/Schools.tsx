import { useState } from "react";
import { motion } from "framer-motion";
import DataTable from "@/components/ui/DataTable";
import AddSchoolModal from "@/components/modals/AddSchoolModal";

type School = {
  name: string;
  users: number;
  status: string;
};

const Schools = () => {
  const [modalOpen, setModalOpen] = useState(false);

  // ✅ Make data dynamic (FIX SAVE ISSUE)
  const [schools, setSchools] = useState<School[]>([
    { name: "Green Valley School", users: 120, status: "Active" },
    { name: "Bright Future Academy", users: 80, status: "Inactive" },
  ]);

  const columns = [
    { header: "School Name", accessor: "name" as const },
    { header: "Users", accessor: "users" as const },
    { header: "Status", accessor: "status" as const },
  ];

  // ✅ Handle new school creation
  const handleSuccess = (newSchool?: any) => {
    if (newSchool) {
      setSchools((prev) => [
        ...prev,
        {
          name: newSchool.name,
          users: 0,
          status: "Active",
        },
      ]);
    }

    setModalOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* 🔹 Header */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
        <div>
          <h1 className="text-2xl font-bold">Schools</h1>
          <p className="text-gray-500 text-sm">
            Manage all schools on the platform
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm transition"
        >
          + Add School
        </motion.button>
      </div>

      {/* 🔹 Table or Empty State */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white p-4 rounded-xl shadow-sm"
      >
        {schools.length > 0 ? (
          <DataTable data={schools} columns={columns} />
        ) : (
          <div className="text-center py-10 text-gray-400">
            No schools yet. Click “Add School” to get started.
          </div>
        )}
      </motion.div>

      {/* 🔹 Modal */}
      <AddSchoolModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleSuccess}
      />
    </motion.div>
  );
};

export default Schools;