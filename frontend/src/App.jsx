import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import ForgotPassword from "./pages/ForgotPassword";
import Chat from "./pages/Chat";
import ChatHistory from "./pages/ChatHistory";
import Profile from "./pages/Profile";

function App() {
  const token = useSelector((state) => state.auth.token);

  return (
    <Router>
      <div className="bg-gray-900 min-h-screen text-white">
        {token && <Navbar />}
        <Routes>
          <Route path="/" element={token ? <Navigate to="/chat" /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/chat" element={token ? <Chat /> : <Navigate to="/login" />} />
          <Route path="/history" element={token ? <ChatHistory /> : <Navigate to="/login" />} />
          <Route path="/profile" element={token ? <Profile /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
