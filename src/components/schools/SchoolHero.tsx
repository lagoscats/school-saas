import { motion } from "framer-motion";
import { School } from "@/types/school";

type Props = {
  school: School;
};

// 🔥 Animation
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const SchoolHero = ({ school }: Props) => {
  return (
    <section
      id="home"
      className="relative min-h-[85vh] flex items-center justify-center px-6 text-center overflow-hidden"
    >
      {/* 🔥 Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${
            school.hero_image ||
            "https://images.unsplash.com/photo-1588072432836-e10032774350"
          })`,
        }}
      />

      {/* 🔥 Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* 🔥 Content */}
      <motion.div
        variants={{
          show: { transition: { staggerChildren: 0.15 } },
        }}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-3xl"
      >
        {/* 🔹 School Name */}
        <motion.h1
          variants={fadeUp}
          className="text-4xl md:text-6xl font-extrabold text-white leading-tight"
        >
          {school.hero_title || `Welcome to ${school.name}`}
        </motion.h1>

        {/* 🔹 Subtitle */}
        <motion.p
          variants={fadeUp}
          className="mt-4 text-gray-200 text-lg md:text-xl"
        >
          {school.hero_subtitle ||
            "Empowering students with knowledge, discipline, and excellence."}
        </motion.p>

        {/* 🔹 CTA Buttons */}
        <motion.div
          variants={fadeUp}
          className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#admissions"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition"
          >
            Apply Now
          </a>

          <a
            href="#features"
            className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-medium border border-white/30 transition"
          >
            Explore More
          </a>
        </motion.div>

        {/* 🔹 Optional Badge */}
        <motion.div
          variants={fadeUp}
          className="mt-6 text-sm text-gray-300"
        >
          {school.type && `${school.type} School`}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default SchoolHero;