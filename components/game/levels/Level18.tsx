"use client";

import { useState, useEffect } from "react";
import { LevelProps } from "@/lib/types";

export function Level18({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [buttonVel, setButtonVel] = useState(0.5);
  const [buttonPos, setButtonPos] = useState({ x: 50, y: 50 });
  const [buttonSize, setButtonSize] = useState(100);

  useEffect(() => {
    let angle = Math.random() * Math.PI * 2;
    let vel = 0.5;

    const interval = setInterval(() => {
      vel += 0.05; // Accelerates
      const speed = Math.min(5, vel);

      setButtonPos((prev) => ({
        x: Math.max(5, Math.min(95, prev.x + Math.cos(angle) * speed)),
        y: Math.max(5, Math.min(95, prev.y + Math.sin(angle) * speed)),
      }));

      // Random direction change
      if (Math.random() > 0.95) {
        angle = Math.random() * Math.PI * 2;
      }

      // Shrink as speed increases
      setButtonSize((prev) => Math.max(30, prev - 0.2));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const handleClick = () => {
    audio.play("win");
    onComplete();
  };

  const handleMiss = () => {
    audio.play("wrong");
    onFail();
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-background relative"
      onClick={handleMiss}
    >
      <div className="absolute top-4 left-4 font-mono text-sm text-muted-foreground">
        <p>ACCELERATING BUTTON</p>
        <p>Size: {Math.round(buttonSize)}px</p>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          handleClick();
        }}
        className="absolute px-6 py-3 bg-primary text-primary-foreground font-mono font-bold border-2 border-primary transition-all"
        style={{
          left: `${buttonPos.x}%`,
          top: `${buttonPos.y}%`,
          transform: "translate(-50%, -50%)",
          width: `${buttonSize}px`,
          fontSize: `${buttonSize * 0.3}px`,
        }}
      >
        GO!
      </button>
    </div>
  );
}
