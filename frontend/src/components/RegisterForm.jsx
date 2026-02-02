import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function RegisterForm() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/auth/register", {
                username,
                password,
            });
            setMessage(res.data.msg);

            //  Redirige vers la page de connexion après succès
            setTimeout(() => {
                navigate("/login");
            }, 1500);
        } catch (err) {
            setMessage(err.response?.data?.msg || "Erreur lors de l'inscription");
        }
    };

    return (
        <div className="form-box">
            <h2>Inscription</h2>
            <form onSubmit={handleRegister}>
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
                <button type="submit">S'inscrire</button>
            </form>
            <p className="form-message">{message}</p>

            {/*  Lien vers la page de connexion */}
            <p className="switch-link">
                Déjà un compte ? <Link to="/login">Connectez‑vous</Link>
            </p>
        </div>
    );
}

export default RegisterForm;
