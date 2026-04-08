import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ✅ Import your School type
import type { School } from "@/types/school";

type FormData = {
  name: string;
  address: string;
  phone: string;
  type: string;
  state: string;
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FormData) => void;
  editingSchool?: School | null;
};

const AddSchoolModal = ({ isOpen, onClose, onSubmit, editingSchool }: Props) => {
  const [form, setForm] = useState<FormData>({
    name: "",
    address: "",
    phone: "",
    type: "Primary",
    state: "",
  });

  const [loading, setLoading] = useState(false);

  // ✅ Prefill form when editing
  useEffect(() => {
  if (editingSchool) {
    setForm({
      name: editingSchool.name || "",
      address: editingSchool.address || "",
      phone: editingSchool.phone || "",
      type: editingSchool.type || "Primary",
      state: editingSchool?.state || "", // ✅ fixed
    });
  } else {
    setForm({
      name: "",
      address: "",
      phone: "",
      type: "Primary",
      state: "",
    });
  }
}, [editingSchool, isOpen]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!form.name || !form.state) {
      alert("Name & State required");
      return;
    }

    try {
      setLoading(true);
      await onSubmit(form);
      onClose();
    } catch (err) {
      console.error(err);
      alert("Failed to save school");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4"
        >
          <motion.div
            initial={{ scale: 0.9, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 40 }}
            className="bg-white w-full max-w-md rounded-xl p-6 space-y-4 shadow-xl"
          >
            {/* Title */}
            <h2 className="text-xl font-bold">
              {editingSchool ? "Edit School" : "Add School"}
            </h2>

            <input
              name="name"
              placeholder="School Name"
              value={form.name}
              onChange={handleChange}
              className="input"
            />

            <input
              name="address"
              placeholder="Address"
              value={form.address}
              onChange={handleChange}
              className="input"
            />

            <input
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
              className="input"
            />

            <input
              name="state"
              placeholder="State (e.g. Enugu)"
              value={form.state}
              onChange={handleChange}
              className="input"
            />

            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="input"
            >
              <option value="Primary">Primary</option>
              <option value="Secondary">Secondary</option>
            </select>

            <div className="flex justify-end gap-2">
              <button onClick={onClose} className="text-gray-500">
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                disabled={loading}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                {loading
                  ? "Saving..."
                  : editingSchool
                  ? "Update"
                  : "Save"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AddSchoolModal;