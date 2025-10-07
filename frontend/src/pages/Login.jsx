import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/slices/authSlice";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((s) => s.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(loginUser({ email, password }));
    if (res.meta.requestStatus === "fulfilled") navigate("/chat");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-900 text-white">
      <form onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded-lg w-96">
        <h2 className="text-2xl font-semibold mb-4 text-center">Login</h2>
        <input type="email" placeholder="Email" className="w-full p-2 mb-4 bg-gray-700 rounded"
          value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" className="w-full p-2 mb-4 bg-gray-700 rounded"
          value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" className="bg-blue-500 w-full py-2 rounded hover:bg-blue-600">
          {loading ? "Logging in..." : "Login"}
        </button>
        {error && <p className="text-red-400 mt-2">{error}</p>}
        <p className="mt-4 text-center">
          <Link to="/signup" className="text-blue-400 hover:underline mr-4">Sign Up</Link>
          <Link to="/forgot-password" className="text-blue-400 hover:underline">Forgot Password?</Link>
        </p>
      </form>
    </div>
  );
}
