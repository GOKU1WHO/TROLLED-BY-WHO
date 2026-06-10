"use client";

import { useEffect, useState } from "react";

interface TauntBubbleProps {
  message: string | null;
}

export function TauntBubble({ message }: TauntBubbleProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [displayMessage, setDisplayMessage] = useState<string | null>(null);

  useEffect(() => {
    if (message) {
      setDisplayMessage(message);
      setIsVisible(true);
    } else {
      setIsVisible(false);
      // Clear message after animation
      const timeout = setTimeout(() => setDisplayMessage(null), 300);
      return () => clearTimeout(timeout);
    }
  }, [message]);

  if (!displayMessage) return null;

    return (
    <div
      className={`
        fixed top-20 left-1/2 -translate-x-1/2 z-50
        transition-all duration-300 ease-out
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}
      `}
    >
      <div className="relative">
        {/* Background glow - NEON PURPLE/CYAN */}
        <div
          className="absolute inset-0 blur-xl opacity-80"
          style={{ background: "linear-gradient(135deg, #ff00ff, #00ffff)" }}
        />
        
        {/* Main bubble - NEON DARK THEME */}
        <div
          className="relative px-8 py-5 rounded-xl font-mono font-bold text-center shadow-2xl"
          style={{
            background: "linear-gradient(145deg, #0a0015, #150a25)",
            border: "3px solid #00ff41",
            boxShadow: "0 0 30px rgba(0, 255, 65, 0.8), 0 0 60px rgba(0, 255, 255, 0.4), inset 0 0 30px rgba(0, 255, 65, 0.15)",
            color: "#00ff41",
            minWidth: "320px",
            textShadow: "0 0 10px #00ff41, 0 0 20px #00ffff",
          }}
        >
          {/* Crystal clear text with neon glow */}
          <span 
            className="relative inline-block text-lg leading-relaxed font-bold"
            style={{
              textShadow: "0 0 15px #00ff41, 0 0 25px #00ffff, 0 0 35px #ff00ff",
              letterSpacing: "1px",
              filter: "drop-shadow(0 0 8px #00ff41)",
            }}
          >
            {displayMessage}
          </span>
        </div>

        {/* Speech tail - NEON GREEN */}
        <div
          className="absolute left-1/2 -bottom-3 -translate-x-1/2 w-0 h-0"
          style={{
            borderLeft: "12px solid transparent",
            borderRight: "12px solid transparent",
            borderTop: "12px solid #00ff41",
            filter: "drop-shadow(0 0 10px #00ff41)",
          }}
        />
      </div>

      {/* EXTREME neon particles */}
      <div 
        className="absolute -top-4 -left-4 w-3 h-3 rounded-full animate-ping" 
        style={{ background: "#00ff41", animationDuration: "0.8s", boxShadow: "0 0 10px #00ff41" }} 
      />
      <div 
        className="absolute -top-2 -right-6 w-2 h-2 rounded-full animate-pulse" 
        style={{ background: "#00ffff", animationDuration: "0.6s", boxShadow: "0 0 8px #00ffff" }} 
      />
      <div 
        className="absolute -bottom-2 left-6 w-2.5 h-2.5 rounded-full animate-bounce" 
        style={{ background: "#ff00ff", animationDuration: "0.5s", boxShadow: "0 0 10px #ff00ff" }} 
      />
      <div 
        className="absolute top-2 right-4 w-1.5 h-1.5 rounded-full animate-ping" 
        style={{ background: "#00ff41", animationDuration: "1s", animationDelay: "0.3s", boxShadow: "0 0 8px #00ff41" }} 
      />
    </div>
  );
}
