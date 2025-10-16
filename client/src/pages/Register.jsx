import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handlerSubmit = (e) => {
    e.preventDefault();

    const data = { name, email, password };
    axios
      .post("http://localhost:1000/User", data)
      .then((res) => {
        console.log("User registered:", res.data);
        setEmail('');
    setName('')
    setPassword('')
        navigate("/hero"); // ✅ navigate only after successful registration
      })
      .catch((err) => console.log("Error:", err));
  };

  return (
    <form
      onSubmit={handlerSubmit}
      className="mx-auto mt-12 w-full max-w-2xl rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
    >
      <h2 className="mb-6 text-center text-2xl font-semibold">Create an account</h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex flex-col">
          <label htmlFor="username" className="mb-2 text-sm font-medium text-gray-700">
            Username
          </label>
          <input
            id="username"
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Enter your name"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300"
            required
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="email" className="mb-2 text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300"
            required
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="password" className="mb-2 text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Enter your password"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300"
            required
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="confirmPassword" className="mb-2 text-sm font-medium text-gray-700">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300"
            required
          />
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <button
          type="submit"
          className="w-full max-w-xs rounded-md bg-green-500 px-4 py-2 text-sm font-medium text-white shadow hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-300"
        >
          Register
        </button>
      </div>
    </form>
  );
};

export default Register;
