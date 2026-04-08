import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
      
      {/* 🔥 Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1588072432836-e10032774350"
          alt="School"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* 🔥 Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-4xl px-6"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Build, Manage & Scale Schools Digitally 🚀
        </h1>

        <p className="mt-6 text-lg md:text-xl opacity-90">
          A complete SaaS platform for school management, admissions, and growth.
        </p>

        {/* CTA */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/register">
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg shadow-lg">
              Get Started
            </button>
          </Link>

          <button
            onClick={() =>
              document
                .getElementById("schools")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
          >
            Explore Schools
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;