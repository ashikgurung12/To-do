import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaRocket,
  FaSave,
} from "react-icons/fa";

import { apiRequest } from "../services/api";
const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [error, setError] = useState(" ");
  const navigate = useNavigate();
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const formData = new FormData(e.target);
    const username = formData.get("username");
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const res = await apiRequest.post("/auth/register", {
        username,
        email,
        password,
      });
      console.log(res);
      navigate("/login");
    } catch (error) {
      setError("something went wrong");
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#e8e2d6] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* 90s Style Header */}
        <div className="text-center">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-[#3a4a5a] border-2 border-[#47566a] rounded-sm flex items-center justify-center">
              <span className="text-[#e8e2d6] font-bold text-2xl font-mono">
                TI
              </span>
            </div>
            <div>
              <h1 className="text-4xl font-bold text-[#2c3846] font-mono">
                TrackIt
              </h1>
              <p className="text-[#5a6b82] text-sm">Professional Task Suite</p>
            </div>
          </div>

          {/* 90s Style Announcement Bar */}
          <div className="bg-[#2c3846] border-2 border-[#47566a] py-3 px-4 mb-6">
            <div className="flex items-center justify-center space-x-2 text-sm text-[#a8b4c4] font-mono">
              <FaSave className="text-[#8c9aad]" />
              <span>New User Registration • v2.1</span>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-[#2c3846] font-mono mt-6">
            CREATE ACCOUNT
          </h2>
          <p className="mt-2 text-[#5a6b82] font-mono text-sm">
            Join TrackIt Professional Suite
          </p>
        </div>

        {/* Main Form Container */}
        <div className="bg-[#f0ebe1] border-2 border-[#c8bcac] shadow-lg">
          <form onSubmit={handleSubmit} className="p-8">
            <div className="space-y-6">
              {/* Username Field */}
              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-[#5a6b82] mb-2 font-mono"
                >
                  USERNAME
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaUser className="text-[#8c9aad]" />
                  </div>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    required
                    className="block w-full pl-10 pr-3 py-3 border-2 border-[#c8bcac] bg-[#e8e2d6] text-[#2c3846] placeholder-[#8c9aad] font-mono text-sm focus:outline-none focus:border-[#3a4a5a] focus:ring-0 transition duration-200"
                    placeholder="Enter username"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[#5a6b82] mb-2 font-mono"
                >
                  EMAIL ADDRESS
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaEnvelope className="text-[#8c9aad]" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="block w-full pl-10 pr-3 py-3 border-2 border-[#c8bcac] bg-[#e8e2d6] text-[#2c3846] placeholder-[#8c9aad] font-mono text-sm focus:outline-none focus:border-[#3a4a5a] focus:ring-0 transition duration-200"
                    placeholder="Enter email address"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-[#5a6b82] mb-2 font-mono"
                >
                  PASSWORD
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaLock className="text-[#8c9aad]" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    className="block w-full pl-10 pr-10 py-3 border-2 border-[#c8bcac] bg-[#e8e2d6] text-[#2c3846] placeholder-[#8c9aad] font-mono text-sm focus:outline-none focus:border-[#3a4a5a] focus:ring-0 transition duration-200"
                    placeholder="Enter password"
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#8c9aad] hover:text-[#5a6b82] transition duration-200"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#8c9aad] hover:bg-[#7a8a9d] text-[#2c3846] py-4 font-bold border-2 border-[#6b7d95] hover:border-[#5a6b82] transition-all duration-300 flex items-center justify-center space-x-3 font-mono text-sm disabled:opacity-50 disabled:cursor-not-allowed relative group"
              >
                {/* 90's corner brackets */}
                <div className="absolute top-2 left-2 w-2 h-2 border-l-2 border-t-2 border-[#5a6b82] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-2 right-2 w-2 h-2 border-r-2 border-t-2 border-[#5a6b82] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-2 left-2 w-2 h-2 border-l-2 border-b-2 border-[#5a6b82] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-2 right-2 w-2 h-2 border-r-2 border-b-2 border-[#5a6b82] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-[#2c3846] border-t-transparent rounded-full animate-spin" />
                    <span>CREATING ACCOUNT...</span>
                  </>
                ) : (
                  <>
                    <FaRocket className="text-sm group-hover:animate-pulse" />
                    <span>CREATE ACCOUNT</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Footer */}
          <div className="bg-[#f0ebe1] border-t-2 border-[#c8bcac] p-6 text-center">
            <p className="text-[#5a6b82] text-sm font-mono">
              Have an account?{" "}
              <Link
                to="/login"
                className="text-[#3a4a5a] hover:text-[#2c3846] underline font-mono"
              >
                SIGN IN
              </Link>
            </p>
          </div>
        </div>

        {/* 90s Style Footer Note */}
        <div className="text-center">
          <p className="text-xs text-[#8c9aad] font-mono">
            TrackIt Pro v2.1 • Since 1998
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
