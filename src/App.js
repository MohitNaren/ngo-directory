import React, { useState, useEffect } from "react";
import ngosData from "./ngos.json";
import Chatbot from "./Chatbot";
import Particles from "react-tsparticles";
import confetti from "canvas-confetti";

function App() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(ngosData.map((n) => n.category))];
  const filteredNgos =
    filter === "All"
      ? ngosData
      : ngosData.filter((ngo) => ngo.category === filter);

  const handleDonate = (link) => {
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    window.open(link, "_blank");
  };

  // Scroll fade-in animation
  useEffect(() => {
    const onScroll = () => {
      const cards = document.querySelectorAll(".ngo-card");
      cards.forEach((card) => {
        const top = card.getBoundingClientRect().top;
        if (top < window.innerHeight - 50) {
          card.style.opacity = 1;
          card.style.transform = "translateY(0) rotate(0deg)";
        }
      });
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ position: "relative", minHeight: "100vh", padding: "20px" }}>
      {/* PARTICLES */}
      <Particles
        options={{
          background: { color: "#0f0f0f" },
          fpsLimit: 60,
          interactivity: { events: { onHover: { enable: true, mode: "repulse" } } },
          particles: {
            color: { value: "#00c8ff" },
            links: { enable: true, color: "#00c8ff", distance: 150 },
            move: { enable: true, speed: 1 },
            number: { value: 60 },
            size: { value: { min: 1, max: 3 } },
          },
        }}
        style={{ position: "absolute", top: 0, left: 0, zIndex: 0 }}
      />

      {/* HEADER */}
      <header
        style={{
          textAlign: "center",
          marginBottom: "40px",
          padding: "20px",
          background: "#111",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,200,255,0.2)",
          zIndex: 1,
          position: "relative",
        }}
      >
        <h1
          style={{
            fontSize: "40px",
            fontWeight: "800",
            background: "linear-gradient(90deg,#00c8ff,#c800ff,#ffd700)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
            animation: "headerGlow 3s ease-in-out infinite",
            letterSpacing: "1px",
          }}
        >
          🌌 NGO Directory
        </h1>
        <p style={{ fontSize: "16px", color: "#aaa", marginTop: "5px" }}>
          Explore NGOs and make an impact
        </p>
      </header>

      <style>{`
        @keyframes headerGlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      {/* FILTER BUTTONS */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "30px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: "10px 20px",
              margin: "5px",
              borderRadius: "25px",
              border: "2px solid #00c8ff",
              background: filter === cat ? "#00c8ff" : "#1a1a1a",
              color: filter === cat ? "#111" : "#00c8ff",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow:
                filter === cat
                  ? "0 0 15px rgba(0,200,255,0.6)"
                  : "0 0 8px rgba(0,200,255,0.2)",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* NGO CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "30px",
          alignItems: "start",
          position: "relative",
          zIndex: 1,
        }}
      >
        {filteredNgos.map((ngo, i) => (
          <div
            key={i}
            className="ngo-card"
            style={{
              background: "#1a1a1a",
              padding: "25px",
              borderRadius: "25px",
              boxShadow: `0 ${i % 2 === 0 ? 15 : 25}px 40px rgba(0,200,255,0.2),0 0 30px rgba(128,0,255,0.2)`,
              borderTop: `6px solid ${["#00c8ff", "#c800ff", "#ffd700"][i % 3]}`,
              transform: `translateY(50px) rotate(${i % 2 === 0 ? -2 : 2}deg)`,
              opacity: 0,
              transition: "all 0.6s ease",
              cursor: "pointer",
              position: "relative",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.05) rotate(0deg)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = `rotate(${i % 2 === 0 ? -2 : 2}deg)`)
            }
          >
            <h2 style={{ color: "#00c8ff", fontWeight: "800" }}>{ngo.name}</h2>
            <span
              style={{
                background: "#c800ff33",
                color: "#c800ff",
                padding: "5px 12px",
                borderRadius: "20px",
                fontSize: "13px",
                fontWeight: "700",
              }}
            >
              {ngo.category}
            </span>
            <p style={{ color: "#ccc", marginTop: "12px", lineHeight: "1.6" }}>
              {ngo.description}
            </p>
            <p style={{ color: "#aaa", fontSize: "13px", marginTop: "10px" }}>
              📧 {ngo.contact}
            </p>
            <button
              onClick={() => handleDonate(ngo.donationLink)}
              style={{
                marginTop: "15px",
                padding: "10px 22px",
                borderRadius: "30px",
                border: "none",
                background: "linear-gradient(135deg, #00c8ff, #c800ff)",
                color: "#fff",
                fontWeight: "700",
                fontSize: "14px",
                boxShadow:
                  "0 0 15px rgba(0,200,255,0.6), 0 0 25px rgba(200,0,255,0.4)",
                transition: "all 0.3s ease",
                position: "relative",
                overflow: "hidden",
              }}
            >
              💖 Donate
            </button>
          </div>
        ))}
      </div>

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
}

export default App;
