import { Link } from "react-router-dom";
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

// 🔥 Animations
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const LiveSchoolsSection = () => {
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSchools = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("schools")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Fetch error:", error);
    } else {
      setSchools(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchSchools();

    const channel = supabase
      .channel("schools-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "schools" },
        fetchSchools
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  console.log(schools);
  
  return (
    <section className="py-20 px-6 max-w-6xl mx-auto text-center">

      {/* 🔥 Header */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <motion.h2
          variants={fadeUp}
          className="text-3xl md:text-4xl font-extrabold"
        >
          Featured Schools
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="text-gray-500 mt-3 max-w-xl mx-auto"
        >
          Explore schools already using our platform
        </motion.p>
      </motion.div>

      {/* 🔄 Loading */}
      {loading && (
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {[1, 2, 3].map((_, i) => (
            <div
              key={i}
              className="h-40 bg-gray-200 animate-pulse rounded-xl"
            />
          ))}
        </div>
      )}

      {/* ✅ Schools */}
      {!loading && schools.length > 0 && (
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10"
        >
          {schools.map((school) => (
            <motion.div
              key={school.id}
              variants={fadeUp}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                to={`/schools/${school.slug}`}
                className="block bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden"
              >
                <div className="p-6 text-left">

                  <h3 className="text-lg font-bold text-gray-800">
                    {school.name}
                  </h3>

                  <p className="text-gray-500 text-sm mt-1">
                    {school.address || "No address provided"}
                  </p>

                  <div className="mt-4 flex justify-between items-center">
                    <span className="text-xs px-2 py-1 bg-blue-100 text-blue-600 rounded-full">
                      {school.type}
                    </span>

                    <span className="text-blue-600 text-sm font-medium">
                      View →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* ❌ Empty */}
      {!loading && schools.length === 0 && (
        <motion.p className="text-gray-400 mt-10">
          No schools available yet.
        </motion.p>
      )}
    </section>
  );
};

export default LiveSchoolsSection;