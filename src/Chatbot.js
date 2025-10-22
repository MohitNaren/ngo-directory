import React, { useState, useEffect } from "react";
import ngosData from "./ngos.json";

export default function Chatbot() {
  const [input, setInput] = useState("");
  const [reply, setReply] = useState("");
  const [yOffset, setYOffset] = useState(0);

  // Floating effect
  useEffect(() => {
    const interval = setInterval(() => {
      setYOffset((prev) => (prev < 10 ? prev + 0.3 : 0));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const handleAsk = () => {
    const found = ngosData.filter((n) =>
      n.category.toLowerCase().includes(input.toLowerCase())
    );
    let response = found.length
      ? `Here are some NGOs for "${input}": ${found
          .map((n) => n.name)
          .join(", ")}`
      : `Sorry, no NGOs found for "${input}".`;

    // Typewriter effect
    setReply("");
    let i = 0;
    const interval = setInterval(() => {
      setReply(response.slice(0, i));
      i++;
      if (i > response.length) clearInterval(interval);
    }, 20);

    setInput("");
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: `${50 + yOffset}px`,
        right: "50px",
        width: "320px",
        background: "#111",
        borderRadius: "25px",
        padding: "25px",
        boxShadow: "0 0 35px rgba(0,200,255,0.3), 0 0 25px rgba(200,0,255,0.2)",
        zIndex: 1000,
        color: "#fff",
        fontFamily: "'Poppins', sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        cursor: "grab",
      }}
      draggable
    >
      <h4
        style={{
          color: "#00c8ff",
          marginBottom: "15px",
          textAlign: "center",
          fontWeight: "700",
        }}
      >
        🤖 NGO Finder
      </h4>
      <input
        type="text"
        value={input}
        placeholder="Type a cause..."
        onChange={(e) => setInput(e.target.value)}
        style={{
          width: "90%",
          padding: "10px",
          borderRadius: "20px",
          border: "2px solid #00c8ff",
          background: "#1a1a1a",
          color: "#00c8ff",
          textAlign: "center",
          marginBottom: "10px",
        }}
      />
      <button
        onClick={handleAsk}
        style={{
          padding: "10px 20px",
          borderRadius: "20px",
          border: "none",
          background: "linear-gradient(135deg, #00c8ff, #c800ff)",
          color: "#111",
          fontWeight: "700",
          cursor: "pointer",
          boxShadow:
            "0 0 15px rgba(0,200,255,0.5), 0 0 25px rgba(200,0,255,0.4)",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        Search
      </button>
      <p
        style={{
          marginTop: "10px",
          color: "#ccc",
          fontSize: "14px",
          textAlign: "center",
          minHeight: "40px",
        }}
      >
        {reply}
      </p>
    </div>
  );
}
