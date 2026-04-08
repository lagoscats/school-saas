import { motion } from "framer-motion";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* 🔥 TOP GRID */}
        <div className="grid md:grid-cols-4 gap-10">

          {/* 🔹 BRAND */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-2xl font-bold text-white">
              Bright Future School
            </h2>

            <p className="mt-4 text-sm text-gray-400">
              Empowering schools with modern technology for seamless
              management, admissions, and growth.
            </p>

            {/* 🔹 SOCIALS */}
            <div className="flex gap-4 mt-6 text-lg">
              <FaFacebook className="hover:text-white cursor-pointer" />
              <FaTwitter className="hover:text-white cursor-pointer" />
              <FaInstagram className="hover:text-white cursor-pointer" />
              <FaLinkedin className="hover:text-white cursor-pointer" />
            </div>
          </motion.div>

          {/* 🔹 PRODUCT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h3 className="text-white font-semibold mb-4">Product</h3>

            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/admission" className="hover:text-white">Admissions</Link></li>
              <li><Link to="/dashboard" className="hover:text-white">Dashboard</Link></li>
              <li><Link to="/pricing" className="hover:text-white">Pricing</Link></li>
            </ul>
          </motion.div>

          {/* 🔹 COMPANY */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h3 className="text-white font-semibold mb-4">Company</h3>

            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white">About</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
              <li><Link to="/careers" className="hover:text-white">Careers</Link></li>
            </ul>
          </motion.div>

          {/* 🔹 NEWSLETTER */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h3 className="text-white font-semibold mb-4">
              Subscribe to Updates
            </h3>

            <p className="text-sm text-gray-400 mb-4">
              Get the latest updates and news.
            </p>

            <div className="flex items-center bg-gray-800 rounded-lg overflow-hidden">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 bg-transparent outline-none text-sm"
              />

              <button className="bg-blue-600 px-4 py-2 hover:bg-blue-700 transition">
                <FaPaperPlane />
              </button>
            </div>
          </motion.div>
        </div>

        {/* 🔥 DIVIDER */}
        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">

          {/* 🔹 COPYRIGHT */}
          <p className="text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} SkyForge Technologies. All rights reserved.
          </p>

          {/* 🔹 LEGAL */}
          <div className="flex gap-6">
            <Link to="/terms" className="hover:text-white">
              Terms & Services
            </Link>

            <Link to="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;