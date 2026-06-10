"use client";

import { useState, useEffect } from "react";
import { LevelProps } from "@/lib/types";

export function Level14({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [displayPos, setDisplayPos] = useState({ x: 0, y: 0 });
  const parallaxStrength = 0.3;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setDisplayPos({
        x: e.clientX * parallaxStrength,
        y: e.clientY * parallaxStrength,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleClick = (x: number, y: number) => {
    const actualX = window.innerWidth / 2;
    const actualY = window.innerHeight / 2;
    const clickX = x;
    const clickY = y;

    const distance = Math.sqrt(
      Math.pow(clickX - actualX, 2) + Math.pow(clickY - actualY, 2)
    );

    if (distance < 50) {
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
      onClick={(e) => handleClick(e.clientX, e.clientY)}
    >
      <div className="absolute top-4 left-4 font-mono text-sm text-muted-foreground">
        <p>PARALLAX TRAP</p>
        <p>Click where the button ACTUALLY is</p>
      </div>

      {/* Shadow/guide in center */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-12 h-12 border-2 border-neon-green opacity-20 rounded" />
      </div>

      {/* Visual button (not the real hitbox) */}
      <button
        className="absolute px-8 py-4 bg-primary text-primary-foreground font-mono font-bold text-lg border-2 border-primary pointer-events-none"
        style={{
          left: `${50 + displayPos.x / 50}%`,
          top: `${50 + displayPos.y / 50}%`,
          transform: "translate(-50%, -50%)",
        }}
      >
        CLICK HERE?
      </button>

      {/* Invisible hitbox in center */}
      <div
        className="absolute w-24 h-24 cursor-pointer"
        style={{
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
    </div>
  );
}
