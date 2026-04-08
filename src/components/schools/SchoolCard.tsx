import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

type School = {
  id: string;
  name: string;
  description: string;
  location?: string;
  logo?: string;
  status?: "active" | "inactive";
  hero_image?: string; // optional if not always present
};

interface Props {
  school: School;
  onView?: (id: string) => void;
  loading?: boolean;
}

// 🔥 Animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const SchoolCard = ({ school, onView, loading = false }: Props) => {
  const initials = school.name?.charAt(0)?.toUpperCase() || "?";

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 180, damping: 14 }}
      className="h-full"
    >
      <Card className="h-full rounded-2xl border bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">

        <CardContent className="p-5 flex flex-col gap-4">

          {/* 🔹 Header */}
          <div className="flex items-center gap-4">
            {school.logo ? (
              <img
                src={school.logo}
                alt={school.name}
                className="w-12 h-12 rounded-full object-cover border"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-semibold text-lg">
                {initials}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-base md:text-lg truncate">
                {school.name || "Unnamed School"}
              </h3>

              {school.location && (
                <p className="text-xs md:text-sm text-gray-500 truncate">
                  📍 {school.location}
                </p>
              )}
            </div>

            {/* 🔥 Status Badge */}
            {school.status && (
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  school.status === "active"
                    ? "bg-green-100 text-green-600"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {school.status}
              </span>
            )}
          </div>

          {/* 🔹 Description */}
          <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
            {school.description || "No description provided."}
          </p>

          {/* 🔹 Footer Actions */}
          <div className="flex justify-between items-center mt-auto pt-2">

            {/* 🔹 Small info */}
            <span className="text-xs text-gray-400">
              ID: {school.id.slice(0, 6)}
            </span>

            <Button
              onClick={() => onView?.(school.id)}
              disabled={loading}
              className="rounded-xl px-4"
            >
              {loading ? "Loading..." : "View"}
            </Button>
          </div>

        </CardContent>
      </Card>
    </motion.div>
  );
};

export default SchoolCard;