import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function LoginForm({ setToken }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/auth/login", {
                username,
                password,
            });
            const token = res.data.token;
            localStorage.setItem("token", token);
            setToken(token);
            setMessage("Connexion réussie !");
            navigate("/chat"); //  redirection vers la page chat
        } catch (err) {
            setMessage(err.response?.data?.msg || "Erreur lors de la connexion");
        }
    };

    return (
        <div className="form-box">
            <h2>Connexion</h2>
            <form onSubmit={handleLogin}>
                <input
                    type="text"
                    placeholder="Nom d'utilisateur"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Mot de passe"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit">Se connecter</button>
            </form>
            <p className="form-message">{message}</p>
            <p className="switch-link">
                Pas de compte ? <a href="/register">Créer votre compte ici</a>
            </p>
        </div>
    );
}

export default LoginForm;
