import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="bg-gray-800 flex justify-between items-center p-4">
      <div className="text-xl font-bold">AI Chatbot</div>
      <div className="flex gap-4">
        <Link to="/chat" className="hover:text-blue-400">Chat</Link>
        <Link to="/history" className="hover:text-blue-400">History</Link>
        <Link to="/profile" className="hover:text-blue-400">Profile</Link>
        <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600">Logout</button>
      </div>
    </nav>
  );
}
