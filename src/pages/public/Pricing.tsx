import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Basic",
    price: "₦5,000/month",
    features: ["Student Management", "Basic Reports", "Email Support"],
  },
  {
    name: "Standard",
    price: "₦10,000/month",
    features: [
      "Everything in Basic",
      "Staff Management",
      "Result Processing",
      "Priority Support",
    ],
  },
  {
    name: "Premium",
    price: "₦20,000/month",
    features: [
      "Everything in Standard",
      "Advanced Analytics",
      "Payment Integration",
      "Dedicated Support",
    ],
  },
];

const Pricing = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 space-y-12">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center"
      >
        Pricing Plans
      </motion.h1>

      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="border rounded-xl p-6 shadow-sm hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p className="text-blue-600 font-bold text-lg mt-2">
              {plan.price}
            </p>

            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              {plan.features.map((f, idx) => (
                <li key={idx}>• {f}</li>
              ))}
            </ul>

            <Link
              to="/register"
              className="mt-6 inline-block w-full text-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Get Started
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;