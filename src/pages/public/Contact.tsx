import { motion } from "framer-motion";

const Contact = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-10">
      
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center"
      >
        Contact Us
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center space-y-4"
      >
        <p className="text-gray-600">
          Have questions or want to get started with your school?
        </p>

        <p className="text-lg font-semibold">
          📞 Phone: 08036841029
        </p>

        <p className="text-gray-500">
          Email: support@skyforge.com
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4 border p-6 rounded-xl shadow-sm"
      >
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 rounded-lg"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-3 rounded-lg"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border p-3 rounded-lg"
          rows={4}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </motion.form>
    </div>
  );
};

export default Contact;