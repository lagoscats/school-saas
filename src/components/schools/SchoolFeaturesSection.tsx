import { motion } from "framer-motion";
import { BookOpen, Users, GraduationCap, ShieldCheck, Laptop, BarChart } from "lucide-react";

type Feature = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

const features: Feature[] = [
  {
    title: "Student Management",
    description: "Easily manage student records, profiles, and academic progress in one place.",
    icon: <Users className="w-6 h-6" />,
  },
  {
    title: "Online Learning",
    description: "Enable digital classrooms with assignments, resources, and collaboration tools.",
    icon: <Laptop className="w-6 h-6" />,
  },
  {
    title: "Academic Tracking",
    description: "Track performance, results, and attendance with real-time insights.",
    icon: <BarChart className="w-6 h-6" />,
  },
  {
    title: "Course Management",
    description: "Organize courses, subjects, and curriculum efficiently.",
    icon: <BookOpen className="w-6 h-6" />,
  },
  {
    title: "Staff Management",
    description: "Manage teachers, staff roles, and responsibilities seamlessly.",
    icon: <GraduationCap className="w-6 h-6" />,
  },
  {
    title: "Secure Platform",
    description: "Enterprise-grade security to protect school and student data.",
    icon: <ShieldCheck className="w-6 h-6" />,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const SchoolFeaturesSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Powerful Features for Modern Schools
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Everything you need to manage students, staff, academics, and communication in one unified platform.
          </p>
        </div>

        {/* Features Grid */}
        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow p-6 border border-gray-100"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 text-blue-600 mb-4">
                {feature.icon}
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SchoolFeaturesSection;