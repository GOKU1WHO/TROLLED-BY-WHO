"use client";

import { useState, useEffect } from "react";
import { LevelProps } from "@/lib/types";

export function Level25({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [rotation, setRotation] = useState(0);
  const [buttons, setButtons] = useState<Array<{ id: number; x: number; y: number; label: string; type: "real" | "fake" }>>([]);
  const [buttonIdCounter, setButtonIdCounter] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => prev + 3);
    }, 30);

    return () => clearInterval(interval);
  }, []);

  // Spawn random fake buttons
  useEffect(() => {
    const spawnInterval = setInterval(() => {
      const isFake = Math.random() > 0.3;
      const newButton = {
        id: buttonIdCounter,
        x: Math.random() * 80 + 10,
        y: Math.random() * 80 + 10,
        label: isFake ? "CLICK ME" : "REAL BUTTON",
        type: isFake ? "fake" as const : "real" as const,
      };
      setButtons((prev) => [...prev, newButton]);
      setButtonIdCounter((prev) => prev + 1);

      // Remove after 3 seconds
      setTimeout(() => {
        setButtons((prev) => prev.filter((b) => b.id !== newButton.id));
      }, 3000);
    }, 500);

    return () => clearInterval(spawnInterval);
  }, [buttonIdCounter]);

  const handleClick = (type: string) => {
    if (type === "real") {
      audio.play("win");
      onComplete();
    } else {
      audio.play("wrong");
      onFail();
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden"
      style={{
        filter: `hue-rotate(${rotation}deg)`,
      }}
    >
      <div className="absolute inset-0 pointer-events-none">
        {/* Chaos background */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(circle, rgba(0,255,65,0.1), transparent)",
            animation: "pulse 2s infinite",
          }}
        />
      </div>

      <div className="absolute top-4 left-4 font-mono text-sm text-neon-green z-50">
        <p>ULTIMATE CHAOS</p>
        <p>Click the REAL BUTTON</p>
        <p className="text-neon-pink">Everything is against you...</p>
      </div>

      {/* Chaos text floating around */}
      {["ERROR!", "FAIL!", "NOOB!", "LOL!", "TRY AGAIN", "IMPOSSIBLE!"].map((text, i) => (
        <div
          key={i}
          className="absolute font-mono font-bold text-2xl opacity-30 pointer-events-none"
          style={{
            left: `${Math.sin(rotation / 10 + i) * 40 + 50}%`,
            top: `${Math.cos(rotation / 15 + i) * 40 + 50}%`,
            color: `hsl(${(rotation + i * 60) % 360}, 100%, 50%)`,
            transform: `rotate(${rotation + i * 36}deg)`,
          }}
        >
          {text}
        </div>
      ))}

      {/* Buttons */}
      {buttons.map((btn) => (
        <button
          key={btn.id}
          onClick={() => handleClick(btn.type)}
          className={`absolute px-6 py-3 font-mono font-bold text-lg border-2 transition-transform hover:scale-110 ${
            btn.type === "real"
              ? "bg-neon-green text-black border-neon-green"
              : "bg-neon-pink text-black border-neon-pink"
          }`}
          style={{
            left: `${btn.x}%`,
            top: `${btn.y}%`,
            transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
          }}
        >
          {btn.label}
        </button>
      ))}

      {/* Screen shake effect */}
      <style>{`
        @keyframes chaos-shake {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          10% { transform: translate(-2px, 2px) rotate(-0.5deg); }
          20% { transform: translate(2px, -2px) rotate(0.5deg); }
          30% { transform: translate(-2px, -2px) rotate(-0.5deg); }
          40% { transform: translate(2px, 2px) rotate(0.5deg); }
          50% { transform: translate(-1px, 1px) rotate(-0.3deg); }
          60% { transform: translate(1px, -1px) rotate(0.3deg); }
          70% { transform: translate(-2px, 2px) rotate(-0.5deg); }
          80% { transform: translate(2px, -2px) rotate(0.5deg); }
          90% { transform: translate(-1px, -1px) rotate(-0.3deg); }
        }
      `}</style>
    </div>
  );
}
