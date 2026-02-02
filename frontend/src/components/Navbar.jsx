import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar({ handleLogout }) {
    return (
        <nav className="navbar">
            <Link to="/chat"> Chat</Link>
            <Link to="/profile"> Profil</Link>
            <Link to="/dashboard"> Dashboard</Link>
            <button onClick={handleLogout}>Déconnexion</button>
        </nav>
    );
}

export default Navbar;
