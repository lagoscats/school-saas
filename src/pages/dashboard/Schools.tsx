import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabaseClient";
import DataTable from "@/components/ui/DataTable";
import AddSchoolModal from "@/components/modals/AddSchoolModal";

type School = {
  id: string;
  name: string;
  address: string;
  phone: string;
  type: string;
  hero_image?: string;
  state?: string;
  slug?: string;
  created_at?: string;
};

const Schools = () => {
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<School | null>(null);
  const [saving, setSaving] = useState(false);

  // ✅ Edit handler
  const handleEdit = (school: School) => {
    setEditing(school);
    setModalOpen(true);
  };

  // 🔹 Fetch schools
  const fetchSchools = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("schools")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Fetch error:", error);
    } else {
      setSchools((data as School[]) || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchSchools();

    const channel = supabase
      .channel("schools")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "schools" },
        () => fetchSchools()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // 🔹 Add / Update school
  const handleSaveSchool = async (data: any) => {
    setSaving(true);

    const slug = data.name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");

    try {
      if (editing) {
        // ✅ UPDATE
        const { error } = await supabase
          .from("schools")
          .update({
            name: data.name,
            address: data.address,
            phone: data.phone,
            type: data.type,
            state: data.state,
          })
          .eq("id", editing.id);

        if (error) throw error;
      } else {
        // ✅ INSERT
        const { error } = await supabase.from("schools").insert([
          {
            name: data.name,
            address: data.address,
            phone: data.phone,
            type: data.type,
            state: data.state || "Unknown",
            slug,
          },
        ]);

        if (error) throw error;
      }

      setModalOpen(false);
      setEditing(null);
    } catch (err) {
      console.error("Save error:", err);
      alert("Something went wrong while saving.");
    } finally {
      setSaving(false);
    }
  };

  // 🔹 Delete
  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this school?");
    if (!confirmDelete) return;

    const { error } = await supabase
      .from("schools")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Delete error:", error);
      alert("Failed to delete school");
      return;
    }

    setSchools((prev) => prev.filter((s) => s.id !== id));
  };

  const columns = [
    { header: "Name", accessor: "name" as keyof School },
    { header: "Address", accessor: "address" as keyof School },
    { header: "Phone", accessor: "phone" as keyof School },
    { header: "Type", accessor: "type" as keyof School },
    { header: "Actions", accessor: "actions" as any },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center"
      >
        <h1 className="text-2xl font-bold">Schools</h1>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
        >
          + Add School
        </motion.button>
      </motion.div>

      {/* Table */}
      {loading ? (
        <div className="animate-pulse text-gray-400">
          Loading schools...
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <DataTable
            data={schools}
            columns={columns}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        </motion.div>
      )}

      {/* Modal */}
      <AddSchoolModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSubmit={handleSaveSchool}
        editingSchool={editing}
      />
    </div>
  );
};

export default Schools;