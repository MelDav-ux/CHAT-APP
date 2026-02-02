import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import ChatRoom from "./components/ChatRoom";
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
      <Routes>
        {/* Page de connexion */}
        <Route
          path="/login"
          element={<LoginForm setToken={(t) => { setToken(t); fetchUser(t); }} />}
        />

        {/* Page d'inscription */}
        <Route path="/register" element={<RegisterForm />} />

        {/* Page du chat (protégée) */}
        <Route
          path="/chat"
          element={
            token ? (
              <div className="chat-container">
                <p className="user-info">Connecté en tant que <strong>{user?.username}</strong></p>
                <ChatRoom />
                <button className="logout-btn" onClick={handleLogout}>Se déconnecter</button>
              </div>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Redirection par défaut vers login */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
