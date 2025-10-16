import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handlerSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.get(
        `http://localhost:1000/User?email=${email}&password=${password}`
      );

      if (res.data.length > 0) {
        toast.success("Login successful!");
        navigate("/hero");
      } else {
        toast.error("Invalid email or password!");
      }
    } catch (err) {
      console.error("Login error:", err);
      toast.error("Something went wrong! Please try again.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <form
        onSubmit={handlerSubmit}
        className="bg-white w-[380px] p-8 rounded-2xl shadow-md border border-gray-200"
      >
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 tracking-wide">
          Login
        </h2>

        {/* Email */}
        <div className="mb-4 text-left">
          <label
            htmlFor="email"
            className="block text-gray-700 font-medium tracking-wide mb-1"
          >
            Email
          </label>
          <input
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Enter your email"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Password */}
        <div className="mb-6 text-left">
          <label
            htmlFor="password"
            className="block text-gray-700 font-medium tracking-wide mb-1"
          >
            Password
          </label>
          <input
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Enter your password"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full cursor-pointer bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-md tracking-wide transition duration-200"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
