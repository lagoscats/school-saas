import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import PageWrapper from "@/components/animations/PageWrapper";
import { motion } from "framer-motion";
import LiveSchoolsSection from "@/components/sections/LiveSchoolsSection";

// 🔥 Animations
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const floating = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
    },
  },
};

const Home = () => {
  return (
    <PageWrapper>
      <div className="min-h-screen bg-gray-50 overflow-hidden">

        {/* 🔥 HERO */}
        <section className="relative text-center py-28 px-6 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white">

          {/* 🔥 Animated Background Glow */}
          <div className="absolute inset-0 opacity-20">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 10, repeat: Infinity }}
              className="w-96 h-96 bg-white rounded-full blur-3xl mx-auto"
            />
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="relative max-w-4xl mx-auto"
          >
            <motion.h1
              variants={fadeUp}
              className="text-4xl md:text-6xl font-extrabold leading-tight"
            >
              Powering Modern School Management 🚀
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-lg opacity-90"
            >
              Discover, manage, and scale schools with one unified platform built for admins, teachers, and students.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex justify-center gap-4 flex-wrap"
            >
              <Link to="/register">
                <Button className="px-6 py-3 shadow-lg">
                  Get Started
                </Button>
              </Link>

              <Button
                variant="outline"
                onClick={() =>
                  document
                    .getElementById("features")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-6 py-3 text-white border-white hover:bg-white hover:text-blue-600"
              >
                Learn More
              </Button>
            </motion.div>
          </motion.div>
        </section>

        {/* 🔥 FEATURES */}
        
        <section
          id="features"
          className="py-20 px-6 max-w-6xl mx-auto text-center"
        >
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-bold"
            >
              Everything You Need in One Platform
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-gray-600 mt-4 max-w-xl mx-auto"
            >
              From admissions to management — we simplify everything.
            </motion.p>

            <div className="mt-12 grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "School Discovery",
                  desc: "Find and explore schools easily with smart filters.",
                },
                {
                  title: "Dashboard Management",
                  desc: "Admins manage schools, students, and analytics.",
                },
                {
                  title: "Online Applications",
                  desc: "Apply and track admissions seamlessly.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  whileHover={{ y: -10 }}
                  className="p-6 bg-white rounded-xl shadow hover:shadow-2xl transition relative overflow-hidden"
                >
                  {/* Floating icon effect */}
                  <motion.div
                    variants={floating}
                    animate="animate"
                    className="text-3xl mb-4"
                  >
                    🚀
                  </motion.div>

                  <h3 className="font-bold text-lg">{item.title}</h3>
                  <p className="text-gray-600 mt-2">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

{/* 🔥 LIVE SCHOOLS */}
<LiveSchoolsSection />

        {/* 🔥 PRICING */}
        <section className="py-20 px-6 bg-gray-100 text-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-6xl mx-auto"
          >
            <motion.h2 variants={fadeUp} className="text-3xl font-bold">
              Simple, Transparent Pricing
            </motion.h2>

            <div className="mt-12 grid md:grid-cols-3 gap-8">
              {[
                { name: "Basic", price: "₦0", desc: "For small schools" },
                { name: "Standard", price: "₦10,000/mo", desc: "Growing schools" },
                { name: "Premium", price: "₦25,000/mo", desc: "Full features" },
              ].map((plan, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  whileHover={{ scale: 1.07 }}
                  className="p-6 bg-white rounded-xl shadow-lg border hover:border-blue-500 transition"
                >
                  <h3 className="font-bold text-xl">{plan.name}</h3>
                  <p className="text-3xl font-extrabold mt-4">{plan.price}</p>
                  <p className="text-gray-500 mt-2">{plan.desc}</p>

                  <Button className="mt-6 w-full">
                    Choose Plan
                  </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>


        {/* 🔥 CTA */}
        <section className="py-20 px-6 text-center bg-blue-600 text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl font-bold">
              Ready to Transform Your School?
            </h2>

            <p className="mt-4 opacity-90">
              Join hundreds of schools already using our platform.
            </p>

            <Link to="/register">
              <motion.div whileHover={{ scale: 1.05 }}>
                <Button className="mt-6 px-6 py-3 bg-white text-blue-600 hover:bg-gray-100">
                  Get Started Now
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        </section>
      </div>
    </PageWrapper>
  );
};

export default Home;