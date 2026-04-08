import { motion } from "framer-motion";
import { School } from "@/types/school";

type Props = {
  school: School;
};

// 🔥 Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const SchoolFooter = ({ school }: Props) => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6 mt-20">
      <motion.div
        variants={{
          show: {
            transition: { staggerChildren: 0.15 },
          },
        }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center md:text-left"
      >
        {/* 🔹 School Info */}
        <motion.div variants={fadeUp}>
          <h2 className="text-xl font-bold text-white">
            {school.name}
          </h2>

          <p className="mt-3 text-sm text-gray-400">
            {school.address || "No address provided"}
          </p>

          <p className="mt-2 text-sm text-gray-400">
            {school.phone || "No contact available"}
          </p>
        </motion.div>

        {/* 🔹 Quick Links */}
        <motion.div variants={fadeUp}>
          <h3 className="text-lg font-semibold text-white">
            Quick Links
          </h3>

          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href="#home" className="hover:text-white transition">
                Home
              </a>
            </li>
            <li>
              <a href="#features" className="hover:text-white transition">
                Why Us
              </a>
            </li>
            <li>
              <a href="#admissions" className="hover:text-white transition">
                Admissions
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white transition">
                Contact
              </a>
            </li>
          </ul>
        </motion.div>

        {/* 🔹 CTA */}
        <motion.div variants={fadeUp}>
          <h3 className="text-lg font-semibold text-white">
            Get Started
          </h3>

          <p className="mt-3 text-sm text-gray-400">
            Apply now and begin your journey with {school.name}.
          </p>

          <a
            href="#admissions"
            className="inline-block mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm transition"
          >
            Apply Now
          </a>
        </motion.div>
      </motion.div>

      {/* 🔻 Bottom Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500"
      >
        © {new Date().getFullYear()} {school.name}. All rights reserved.
      </motion.div>
    </footer>
  );
};

export default SchoolFooter;