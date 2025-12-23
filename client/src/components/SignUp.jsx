import React, { useState } from "react";
import { assets } from "../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";
import { apiRequest } from "../utils/api";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();


  const handleSubmit = async (e) => {
  e.preventDefault();

  if (form.password !== form.confirmPassword) {
    return toast.error("Passwords do not match");
  }

  try {
    setLoading(true);

    await apiRequest("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        username: form.username,
        email: form.email,
        password: form.password,
      }),
    });

    toast.success("Account created successfully!");

    await apiRequest("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: form.email,
        password: form.password,
      }),
    });

    toast.success("Logged in successfully");
    navigate("/create-profile"); 

  } catch (err) {
    toast.error(err.message || "Something went wrong");
  } finally {
    setLoading(false);
  }
};

  const handleGoogleSignup = () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/api/auth/google`;  
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <div className="w-full md:w-1/2 flex items-center justify-center px-6 py-10">
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
          <h2 className="text-3xl text-center">Start with <span className="text-3xl text-center font-semibold">proof</span></h2>
          <p className="text-sm text-gray-500 text-center">
            Evidence-first visibility for serious talent.
          </p>

          <button
            type="button"
            onClick={handleGoogleSignup}
            className="w-full h-12 bg-gray-100 rounded-md flex items-center justify-center font-medium"
          >
            <FcGoogle className="mr-2" />
            Google
          </button>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="text-sm text-gray-500">or continue with</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>

          {["username", "email"].map((field) => (
            <div key={field} className="w-full space-y-1">
              <label className="text-sm font-medium text-gray-700 capitalize">
                {field === "email" ? "Email" : "User name"}
              </label>
              <input
                type={field}
                value={form[field]}
                placeholder={field === "email" ? "johndoe@gmail.com" : "User Name"}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                className="w-full h-12 px-4 border border-gray-300 rounded-md text-sm outline-none focus:border-[#449FED]"
                required
              />
            </div>
          ))}

          {["password", "confirmPassword"].map((field) => (
            <div key={field} className="w-full space-y-1">
              <label className="text-sm font-medium text-gray-700">
                {field === "password" ? "Password" : "Confirm Password"}
              </label>

              <div className="flex items-center h-12 px-4 border border-gray-300 rounded-md focus-within:border-[#449FED]">
                <input
                  type={showPassword ? "text" : "password"}
                  value={form[field]}
                  placeholder={field === "password" ? "Password" : "Confirm Password"}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  className="flex-1 text-sm outline-none"
                  required
                />

                <button
                  type="button"
                  className="text-gray-400"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          ))}

          <p className="text-xs text-gray-500">
            By registering you accept nexio{" "}
            <span className="text-[#449FED]">Terms of Service</span> &{" "}
            <span className="text-[#449FED]">Privacy Policy</span>
          </p>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 bg-[#449FED] text-white rounded-md"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>

          <p className="text-sm text-center text-gray-500">
            Already have an account?{" "}
            <Link to="/signin" className="text-[#449FED]">
              Login
            </Link>
          </p>
        </form>
      </div>

      <div className="hidden md:flex w-1/2 items-center justify-center">
        <img src={assets.signup_image} className="max-h-[520px]" />
      </div>
    </div>
  );
};

export default SignUp;

