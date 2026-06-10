"use client";

import { useState, useEffect } from "react";
import { LevelProps } from "@/lib/types";

export function Level13({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [buttonPos, setButtonPos] = useState({ x: 50, y: 50 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [distance, setDistance] = useState(100);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      // Calculate distance and move button away from cursor
      const rect = window.innerHeight / 2;
      const dx = e.clientX - (window.innerWidth * buttonPos.x) / 100;
      const dy = e.clientY - (window.innerHeight * buttonPos.y) / 100;
      const dist = Math.sqrt(dx * dx + dy * dy);

      setDistance(Math.min(100, dist / 10));

      if (dist < 100) {
        // Button runs away
        const angle = Math.atan2(dy, dx);
        const newX = Math.min(90, Math.max(10, buttonPos.x + Math.cos(angle + Math.PI) * 5));
        const newY = Math.min(90, Math.max(10, buttonPos.y + Math.sin(angle + Math.PI) * 5));
        setButtonPos({ x: newX, y: newY });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [buttonPos]);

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
        <p>CATCH THE BUTTON</p>
        <p>Distance: {Math.round(distance * 10)}</p>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          handleClick();
        }}
        onTouchStart={(e) => {
          e.stopPropagation();
          handleClick();
        }}
        className="absolute px-8 py-4 bg-accent text-accent-foreground font-mono font-bold text-lg border-2 border-accent hover:scale-110 transition-transform"
        style={{
          left: `${buttonPos.x}%`,
          top: `${buttonPos.y}%`,
          transform: "translate(-50%, -50%)",
        }}
      >
        CATCH ME!
      </button>

      <style>{`
        * {
          cursor: crosshair !important;
        }
      `}</style>
    </div>
  );
}
