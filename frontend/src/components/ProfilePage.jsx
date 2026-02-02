import React from "react";

function ProfilePage({ user }) {
    return (
        <div className="profile-container">
            <h2>Mon Profil </h2>
            <p><strong>Nom d’utilisateur :</strong> {user?.username}</p>
            <p><strong>Email :</strong> {user?.email || "non renseigné"}</p>
        </div>
    );
}

export default ProfilePage;
