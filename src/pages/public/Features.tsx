import { motion } from "framer-motion";

const features = [
  "Student Management System",
  "Teacher & Staff Management",
  "Role-Based Access Control",
  "Result & Grading System",
  "Online Payments Integration",
  "Messaging & Notifications",
  "Analytics Dashboard",
  "Multi-School Support",
];

const Features = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 space-y-12">
      
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-4xl font-bold text-center"
      >
        Features
      </motion.h1>

      <div className="grid md:grid-cols-3 gap-6">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="p-6 border rounded-xl shadow-sm hover:shadow-md"
          >
            {feature}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Features;