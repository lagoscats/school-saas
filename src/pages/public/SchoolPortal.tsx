import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { motion } from "framer-motion";

type School = {
  id: string;
  name: string;
  address: string;
  phone: string;
  type: string;
  slug: string;
};

const SchoolPortal = () => {
  const { slug } = useParams();
  const [school, setSchool] = useState<School | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSchool = async () => {
      const { data, error } = await supabase
        .from("schools")
        .select("*")
        .eq("slug", slug)
        .single();

      if (error) {
        console.error(error);
      } else {
        setSchool(data);
      }

      setLoading(false);
    };

    if (slug) fetchSchool();
  }, [slug]);

  if (loading) {
    return <p className="text-center mt-20">Loading school...</p>;
  }

  if (!school) {
    return (
      <p className="text-center mt-20 text-red-500">
        School not found ❌
      </p>
    );
  }

  return (
    <div className="min-h-screen p-6 bg-gray-50">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto bg-white shadow-xl rounded-xl p-8"
      >
        <h1 className="text-3xl font-bold">{school.name}</h1>

        <p className="text-gray-500 mt-2">{school.address}</p>
        <p className="mt-2">📞 {school.phone}</p>

        <span className="inline-block mt-4 px-3 py-1 bg-blue-100 text-blue-600 rounded-full">
          {school.type}
        </span>

        {/* 🔥 Admission Actions */}
        <div className="mt-8 space-y-4">
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg">
            Apply Online
          </button>

          <button className="w-full border py-3 rounded-lg">
            Download Admission Form (PDF)
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default SchoolPortal;