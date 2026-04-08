import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

type School = {
  id: string;
  name: string;
  address: string;
  phone: string;
  type: string;
  slug: string;
};

const Admissions = () => {
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch schools
  const fetchSchools = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("schools")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
    } else {
      setSchools(data as School[]);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchSchools();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      {/* 🔹 Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto"
      >
        <h1 className="text-4xl md:text-5xl font-bold">
          School Admissions 🎓
        </h1>
        <p className="text-gray-600 mt-4">
          Apply to top schools, download brochures, and start your journey.
        </p>
      </motion.div>

      {/* 🔹 Loading */}
      {loading && (
        <div className="mt-12 text-center text-gray-400 animate-pulse">
          Loading schools...
        </div>
      )}

      {/* 🔹 Schools Grid */}
      {!loading && (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {schools.map((school) => (
            <motion.div
              key={school.id}
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-md p-6 border hover:shadow-xl transition"
            >
              {/* School Info */}
              <h3 className="text-xl font-bold text-gray-800">
                {school.name}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                {school.address}
              </p>

              <p className="text-sm text-gray-400 mt-1">
                {school.type} School
              </p>

              {/* Actions */}
              <div className="mt-6 flex flex-col gap-3">
                {/* Apply */}
                <Link to={`/admissions/${school.slug}`}>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg">
                    Apply Now
                  </button>
                </Link>

                {/* PDF Download */}
                <a
                  href={`/pdfs/${school.slug}.pdf`} // 🔥 later connect real PDFs
                  download
                  className="w-full text-center border py-2 rounded-lg hover:bg-gray-100"
                >
                  Download Brochure
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* 🔹 Empty State */}
      {!loading && schools.length === 0 && (
        <div className="text-center mt-12 text-gray-400">
          No schools available yet.
        </div>
      )}
    </div>
  );
};

export default Admissions;