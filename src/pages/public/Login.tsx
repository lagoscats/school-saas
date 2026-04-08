import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";

const Login = () => {
  const navigate = useNavigate();
  const { user, profile, loading, login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [savedEmails, setSavedEmails] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  useEffect(() => {
  const stored = localStorage.getItem("saved_emails");
  if (stored) {
    setSavedEmails(JSON.parse(stored));
  }
}, []);

  // ✅ Redirect when authenticated
  useEffect(() => {
    if (loading) return;

    if (user && profile) {
      navigate("/dashboard", { replace: true });
    }
  }, [user, profile, loading, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    await login(email, password);

// ✅ Save email (no duplicates)
const updatedEmails = [
  email,
  ...savedEmails.filter((e) => e !== email),
].slice(0, 5); // keep last 5

localStorage.setItem("saved_emails", JSON.stringify(updatedEmails));
setSavedEmails(updatedEmails);

    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message || "Invalid login credentials");
    } finally {
      setSubmitting(false);
    }
  };

  // ✅ Loading state
  if (loading && !user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-500">Checking session...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8"
      >
        {/* Header */}
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold">Welcome back 👋</h2>
          <p className="text-gray-500 text-sm">
            Login to continue to your dashboard
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          
          {/* Email */}
          <div className="mb-4 relative">
  <label className="block text-sm mb-1">Email</label>

  <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    onFocus={() => setShowSuggestions(true)}
    onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
    required
    className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
    placeholder="Enter your email"
  />

  {/* 🔥 Suggestions Dropdown */}
  {showSuggestions && savedEmails.length > 0 && (
    <motion.div
      initial={{ opacity: 0, y: -5 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute top-full left-0 w-full bg-white border rounded-lg shadow-md mt-1 z-10"
    >
      {savedEmails.map((item, i) => (
        <div
          key={i}
          onClick={() => {
            setEmail(item);
            setShowSuggestions(false);
          }}
          className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
        >
          {item}
        </div>
      ))}
    </motion.div>
  )}
</div>

          {/* Password */}
          <div className="mb-4">
            <label className="block text-sm mb-1">Password</label>
            <div className="flex items-center border rounded-lg px-3">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full py-2 focus:outline-none"
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-sm text-blue-500"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-500 text-sm mb-4"
            >
              {error}
            </motion.p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {submitting ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Footer Links */}
        <div className="mt-6 flex justify-between text-sm text-gray-500">
          <Link to="/" className="hover:text-blue-500">
            ← Back to Home
          </Link>

          <Link to="/register" className="hover:text-blue-500">
            Create account
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;