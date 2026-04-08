import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

const FooterSection = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8"
      >
        {/* Logo */}
        <div>
          <h2 className="text-xl font-bold text-white">
            SkyForge Technologies
          </h2>
          <p className="mt-2 text-sm">
            Powering modern school systems.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-semibold">Company</h3>
          <ul className="mt-3 space-y-2">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold">Legal</h3>
          <ul className="mt-3 space-y-2">
            <li><Link to="/terms">Terms</Link></li>
            <li><Link to="/privacy">Privacy</Link></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-white font-semibold">Follow Us</h3>
          <div className="flex gap-4 mt-3 text-xl">
            <FaFacebook />
            <FaTwitter />
            <FaInstagram />
          </div>
        </div>
      </motion.div>

      {/* Bottom */}
      <div className="text-center mt-10 text-sm text-gray-500">
        © {new Date().getFullYear()} SkyForge Technologies. All rights reserved.
      </div>
    </footer>
  );
};

export default FooterSection;