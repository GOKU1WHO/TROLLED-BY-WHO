"use client";

import { useState, useEffect } from "react";
import { LevelProps } from "@/lib/types";

export function Level11({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => prev + 2);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const handleClick = () => {
    audio.play("win");
    onComplete();
  };

  const handleWrongClick = () => {
    audio.play("wrong");
    onFail();
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden">
      {/* Spinning text - hard to read */}
      <div
        className="flex flex-col items-center gap-8"
        style={{
          transform: `rotate(${rotation}deg)`,
        }}
      >
        <h1
          className="font-mono font-bold text-4xl text-center"
          style={{
            color: "#00ff41",
            textShadow: "0 0 20px #00ff41",
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
          }}
        >
          CLICK ME WHEN YOU UNDERSTAND THE MESSAGE
        </h1>

        <button
          onClick={handleClick}
          className="px-8 py-4 bg-primary text-primary-foreground font-mono font-bold text-lg border-2 border-primary hover:scale-110 transition-transform"
        >
          I UNDERSTAND
        </button>
      </div>

      {/* Fake buttons */}
      {[...Array(5)].map((_, i) => (
        <button
          key={i}
          onClick={handleWrongClick}
          className="absolute px-6 py-3 bg-card text-card-foreground font-mono border-2 border-accent hover:scale-105 transition-transform"
          style={{
            left: `${15 + i * 15}%`,
            top: `${20 + i * 12}%`,
          }}
        >
          CLICK ME
        </button>
      ))}
    </div>
  );
}
