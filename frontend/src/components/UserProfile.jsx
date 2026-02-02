import React from "react";
import "../styles/UserProfile.css";

function UserProfile({ contact, onClose }) {
    if (!contact) return null;

    return (
        <div className="profile-panel">
            <div className="profile-header">
                <button className="close-btn" onClick={onClose}>✖</button>
                <h3>Profil utilisateur</h3>
            </div>
            <div className="profile-body">
                <img src={contact.avatar} alt={contact.name} className="profile-avatar" />
                <h4>{contact.name}</h4>
                <p><strong>Dernier message :</strong> {contact.lastMessage}</p>
                <p><strong>Email :</strong> {contact.email}</p>
                <p><strong>Status :</strong> En ligne </p>
            </div>
        </div>
    );
}

export default UserProfile;
