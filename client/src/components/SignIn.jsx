import React, { useState } from "react";
import { assets } from "../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";
import { apiRequest } from "../utils/api";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);

    await apiRequest("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    toast.success("Logged in successfully");
    navigate("/profile");

  } catch (err) {
    toast.error(err.message || "Login failed");
  } finally {
    setLoading(false);
  }
};

  const handleGoogleLogin = () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/api/auth/google`;
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <div className="w-full md:w-1/2 flex items-center justify-center px-6">
        <form onSubmit={handleLogin} className="w-full max-w-sm space-y-5">
          <h2 className="text-3xl text-gray-900 text-center">
            <span className="font-light">Hello,</span>{" "}
            <span className="font-semibold">Welcome Back!</span>
          </h2>

          <p className="text-sm text-gray-500 text-center">
            Sign in to continue where your evidence speaks for you.
          </p>

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full h-12 flex items-center justify-center bg-gray-100 rounded-md font-medium"
          >
            <FcGoogle className="w-5 h-5 mr-2" />
            Google
          </button>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="text-sm text-gray-500">or continue with</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>

          <div className="w-full space-y-1">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="johndoe@gmail.com"
              className="w-full h-12 px-4 border border-gray-300 rounded-md text-sm outline-none focus:border-[#449FED]"
              required
            />
          </div>

          <div className="flex items-center h-12 px-4 border rounded-md">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="flex-1 text-sm outline-none"
              required
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="flex justify-between text-sm text-gray-500">
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember me
            </label>
            <Link to="#" className="underline">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 bg-[#449FED] text-white rounded-md"
          >
            {loading ? "Signing in..." : "Login"}
          </button>

          <p className="text-sm text-gray-500 text-center">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-[#449FED] font-medium">
              Sign up for free
            </Link>
          </p>
        </form>
      </div>

      <div className="hidden md:flex w-1/2 items-center justify-center">
        <img src={assets.signin_image} className="max-h-[520px]" />
      </div>
    </div>
  );
};

export default SignIn;

