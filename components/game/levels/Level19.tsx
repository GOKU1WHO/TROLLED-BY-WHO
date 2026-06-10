"use client";

import { useState, useEffect } from "react";
import { LevelProps } from "@/lib/types";

export function Level19({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [buttonPos, setButtonPos] = useState({ x: 50, y: 50 });
  const [velocity, setVelocity] = useState({ x: 0, y: 0 });
  const friction = 0.92;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      const targetX = (e.clientX / window.innerWidth) * 100;
      const targetY = (e.clientY / window.innerHeight) * 100;

      setVelocity((prev) => ({
        x: (targetX - buttonPos.x) * 0.1,
        y: (targetY - buttonPos.y) * 0.1,
      }));
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [buttonPos]);

  useEffect(() => {
    const interval = setInterval(() => {
      setButtonPos((prev) => ({
        x: Math.max(5, Math.min(95, prev.x + velocity.x)),
        y: Math.max(5, Math.min(95, prev.y + velocity.y)),
      }));

      setVelocity((prev) => ({
        x: prev.x * friction,
        y: prev.y * friction,
      }));
    }, 30);

    return () => clearInterval(interval);
  }, [velocity]);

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
        <p>FRICTION SLIDE</p>
        <p>The button slides to your cursor</p>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          handleClick();
        }}
        className="absolute px-8 py-4 bg-primary text-primary-foreground font-mono font-bold text-lg border-2 border-primary transition-all"
        style={{
          left: `${buttonPos.x}%`,
          top: `${buttonPos.y}%`,
          transform: "translate(-50%, -50%)",
        }}
      >
        CLICK ME
      </button>
    </div>
  );
}
