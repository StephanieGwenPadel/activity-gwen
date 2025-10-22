import { useState } from "react";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";
import InputField from "./InputField";
import Button from "./Button";

const LoginPage = ({ onSwitchToSignup }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email || !password) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email");
      setLoading(false);
      return;
    }

    // Simulate login
    setTimeout(() => {
      console.log("Login attempt:", { email, password });
      toast.success(`Welcome back! 👋\nLogged in as ${email}`, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      setEmail("");
      setPassword("");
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
            <h1 className="text-4xl font-bold text-white mb-2">Welcome Back</h1>
            <p className="text-gray-300 text-sm">Sign in to your account</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="backdrop-blur-md bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-red-200 text-sm animate-slideDown">
                {error}
              </div>
            )}

            {/* Email Input */}
            <InputField
              label="Email Address"
              type="email"
              placeholder="enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {/* Password Input */}
            <div className="relative">
              <InputField
                label="enter password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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

            {/* Forgot Password Link */}
            <div className="text-right">
              <a
                href="#"
                className="text-emerald-400 hover:text-emerald-300 text-sm font-medium transition-colors duration-200"
              >
                Forgot Password?
              </a>
            </div>

            {/* Sign In Button */}
            <Button
              text={loading ? "Signing in..." : "Sign In"}
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed"
            />
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-gray-300 text-sm">
              Don't have an account?{" "}
              <button
                onClick={onSwitchToSignup}
                className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors duration-200 underline hover:no-underline"
              >
                Sign up here
              </button>
            </p>
          </div>
        </div>

        {/* Decorative elements */}
      </div>
    </div>
  );
};

export default LoginPage;
