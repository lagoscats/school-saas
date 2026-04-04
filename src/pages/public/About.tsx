import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 space-y-16">

      {/* Hero */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-bold">
          About SkyForge Technologies
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We build modern, scalable school management systems that help institutions
          automate operations, improve communication, and manage data efficiently.
        </p>
      </section>

      {/* Mission */}
      <section className="grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-semibold mb-3">Our Mission</h2>
          <p className="text-gray-600">
            To empower schools with digital tools that simplify administration,
            enhance learning experiences, and enable data-driven decisions.
          </p>
        </motion.div>

        <motion.div
          className="bg-gray-100 h-64 rounded-xl"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
        />
      </section>

      {/* Features */}
      <section>
        <h2 className="text-2xl font-semibold text-center mb-8">
          What We Offer
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Student Management",
            "Staff & Role Management",
            "Results & Grading System",
            "Payments & Billing",
            "Messaging System",
            "Analytics Dashboard",
          ].map((item, i) => (
            <motion.div
              key={i}
              className="p-5 border rounded-xl shadow-sm hover:shadow-md transition"
              whileHover={{ scale: 1.03 }}
            >
              {item}
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;