import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import ChatRoom from "./components/ChatRoom";
import ProfilePage from "./components/ProfilePage";
import Dashboard from "./components/Dashboard";
import Navbar from "./components/Navbar";
import axios from "axios";
import "./App.css";

function App() {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
      fetchUser(savedToken);
    }
  }, []);

  const fetchUser = async (token) => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/me", {
        headers: { Authorization: token },
      });
      setUser(res.data);
    } catch (err) {
      console.error("Erreur récupération utilisateur:", err.response?.data);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  return (
    <Router>
      {token && <Navbar handleLogout={handleLogout} />}
      <Routes>
        <Route path="/login" element={<LoginForm setToken={(t) => { setToken(t); fetchUser(t); }} />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/chat" element={token ? <ChatRoom user={user} /> : <Navigate to="/login" />} />
        <Route path="/profile" element={token ? <ProfilePage user={user} /> : <Navigate to="/login" />} />
        <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
