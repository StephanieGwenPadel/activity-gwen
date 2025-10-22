import { useState } from "react";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";
import InputField from "./InputField";
import Button from "./Button";

const SignupPage = ({ onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (field) => (e) => {
    setFormData({
      ...formData,
      [field]: e.target.value,
    });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { firstName, lastName, email, password, confirmPassword } = formData;

    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    if (firstName.length < 2) {
      setError("First name must be at least 2 characters");
      setLoading(false);
      return;
    }

    if (lastName.length < 2) {
      setError("Last name must be at least 2 characters");
      setLoading(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    // Simulate signup
    setTimeout(() => {
      console.log("Signup attempt:", { firstName, lastName, email, password });
      toast.success(`Welcome, ${firstName}! 🎉\nAccount created successfully`, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Blurred Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-md"
        style={{
          backgroundImage: "url(/pic.avif)",
          zIndex: 0,
        }}
      />
      {/* Dark overlay for better contrast */}
      <div className="absolute inset-0 bg-black/40 z-0" />

      <div className="w-full max-w-md relative z-10">
        {/* Card with backdrop blur and semi-transparent background */}
        <div className="backdrop-blur-md bg-white/10 rounded-2xl p-8 shadow-2xl border border-white/20 transition-all duration-300 hover:shadow-3xl hover:border-white/30">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">
              Create Account
            </h1>
            <p className="text-gray-300 text-sm">
              Join us today and get started
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSignup} className="space-y-4">
            {/* Error Message */}
            {error && (
              <div className="backdrop-blur-md bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-red-200 text-sm animate-slideDown">
                {error}
              </div>
            )}

            {/* Name Row */}
            <div className="grid grid-cols-2 gap-4">
              <InputField
                label="First Name"
                type="text"
                placeholder="Joe"
                value={formData.firstName}
                onChange={handleChange("firstName")}
                required
              />
              <InputField
                label="Last Name"
                type="text"
                placeholder="Goldberg"
                value={formData.lastName}
                onChange={handleChange("lastName")}
                required
              />
            </div>

            {/* Email Input */}
            <InputField
              label="Email Address"
              type="email"
              placeholder="joe@example.com"
              value={formData.email}
              onChange={handleChange("email")}
              required
            />

            {/* Password Input */}
            <div className="relative">
              <InputField
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Minimum 6 characters"
                value={formData.password}
                onChange={handleChange("password")}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-10 text-emerald-200 hover:text-emerald-100 transition-colors duration-200 p-1"
              >
                {showPassword ? (
                  <EyeOff size={20} strokeWidth={2} />
                ) : (
                  <Eye size={20} strokeWidth={2} />
                )}
              </button>
            </div>

            {/* Confirm Password Input */}
            <div className="relative">
              <InputField
                label="Confirm Password"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange("confirmPassword")}
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-10 text-emerald-200 hover:text-emerald-100 transition-colors duration-200 p-1"
              >
                {showConfirmPassword ? (
                  <EyeOff size={20} strokeWidth={2} />
                ) : (
                  <Eye size={20} strokeWidth={2} />
                )}
              </button>
            </div>

            {/* Create Account Button */}
            <Button
              text={loading ? "Creating Account..." : "Create Account"}
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed"
            />
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-gray-300 text-sm">
              Already have an account?{" "}
              <button
                onClick={onSwitchToLogin}
                className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors duration-200 underline hover:no-underline"
              >
                Sign in here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
