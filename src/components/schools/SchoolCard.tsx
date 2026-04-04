import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

type School = {
  id: string;
  name: string;
  description: string;
  location?: string;
  logo?: string;
};

interface Props {
  school: School;
  onView?: (id: string) => void;
  loading?: boolean;
}

const SchoolCard = ({ school, onView, loading = false }: Props) => {
  const initials = school.name?.charAt(0)?.toUpperCase() || "?";

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
    >
      <Card className="rounded-2xl border bg-white shadow-sm hover:shadow-xl transition-all duration-300">
        <CardContent className="p-5 space-y-4">

          {/* Header */}
          <div className="flex items-center gap-4">
            {school.logo ? (
              <img
                src={school.logo}
                alt={school.name}
                className="w-12 h-12 rounded-full object-cover border"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-semibold">
                {initials}
              </div>
            )}

            <div className="min-w-0">
              <h3 className="font-semibold text-lg truncate">
                {school.name || "Unnamed School"}
              </h3>

              {school.location && (
                <p className="text-sm text-gray-500 truncate">
                  {school.location}
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 line-clamp-2">
            {school.description || "No description provided."}
          </p>

          {/* Actions */}
          <div className="flex justify-end pt-2">
            <Button
              onClick={() => onView?.(school.id)}
              disabled={loading}
              className="rounded-xl"
            >
              {loading ? "Loading..." : "View Details"}
            </Button>
          </div>

        </CardContent>
      </Card>
    </motion.div>
  );
};

export default SchoolCard;