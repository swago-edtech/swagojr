import React from "react";
import "./App.css";
import logo from "./swagofinallogo.png"; 
import { ReactTyped } from "react-typed";

function App() {
  const whatsappGroupLink = "https://chat.whatsapp.com/Badh6LlUB1T533rYvBU9bW?mode=ems_copy_t";

  const handleJoinClick = () => {
    window.location.href = whatsappGroupLink;
  };

  return (
    <div className="container">
      <img src={logo} alt="Swago Logo" className="logo" />
      
      <h1 className="title">Welcome to Swago</h1>
      
      <p>A joyful space where kids learn and grow through play. 🌈</p>
      

      <button className="whatsapp-btn whatsapp-btn:hover" onClick={handleJoinClick}>
        Join Our Swago WhatsApp Community 💬
      </button>
    </div>
  );
}

export default App;
