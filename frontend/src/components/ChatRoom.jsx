import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";
import UserProfile from "./UserProfile";
import "../styles/ChatRoom.css";

const socket = io("http://localhost:5000");

function ChatRoom({ user }) {
  const [room, setRoom] = useState("general");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [activeContact, setActiveContact] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    socket.emit("joinRoom", room);
    socket.on("message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("message");
    };
  }, [room]);

  const sendMessage = () => {
    if (message.trim() === "") return;
    socket.emit("chatMessage", { room, content: message, sender: user?.username || "User" });
    setMessage("");
  };

  return (
    <div className="chat-app">
      {/* Sidebar gauche */}
      <div className="sidebar">
        <div className="sidebar-header">
          <img src="https://i.pravatar.cc/40?img=10" alt="avatar" className="avatar" />
          <span>{user?.username || "Moi"}</span>
        </div>
        <div className="contacts">
          {/* Liste des contacts */}
          <div
            className="contact"
            onClick={() => { setActiveContact({ name: "Alice", avatar: "https://i.pravatar.cc/40?img=1", lastMessage: "Salut 👋", email: "alice@example.com" }); setShowProfile(true); }}
          >
            <img src="https://i.pravatar.cc/40?img=1" alt="Alice" className="avatar" />
            <div className="contact-info">
              <span className="name">Alice</span>
              <span className="last-message">Salut 👋</span>
            </div>
          </div>
        </div>
      </div>

      {/* Fenêtre de chat */}
      <div className="chat-window">
        <div className="chat-header">
          <h3>Salle : {room}</h3>
          <input
            type="text"
            placeholder="Nom de la salle"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          />
        </div>
        <div className="chat-messages">
          {messages.map((m, i) => (
            <div key={i} className={`message ${m.sender === user?.username ? "sent" : "received"}`}>
              <p><strong>{m.sender}:</strong> {m.content}</p>
            </div>
          ))}
        </div>
        <div className="chat-input">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Écrire un message..."
          />
          <button onClick={sendMessage}>Envoyer</button>
        </div>
      </div>

      {/* Fenêtre profil utilisateur */}
      {showProfile && (
        <UserProfile contact={activeContact} onClose={() => setShowProfile(false)} />
      )}
    </div>
  );
}

export default ChatRoom;
