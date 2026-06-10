"use client";

import { useState, useEffect } from "react";
import { LevelProps } from "@/lib/types";

export function Level16({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [buttonY, setButtonY] = useState(50);
  const [gravity, setGravity] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setButtonY((prev) => {
        const newY = prev + gravity;
        if (newY >= 85) {
          setGravity((g) => -g * 0.8); // Bounce with friction
          return 85;
        }
        if (newY <= 15) {
          setGravity((g) => -g * 0.8);
          return 15;
        }
        return newY;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [gravity]);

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
        <p>GRAVITY IS WEIRD HERE</p>
        <p>The button bounces unpredictably</p>
      </div>

      {/* Ground indicator */}
      <div className="absolute bottom-0 w-full h-1 bg-neon-green opacity-20" />

      <button
        onClick={(e) => {
          e.stopPropagation();
          handleClick();
        }}
        className="absolute px-8 py-4 bg-primary text-primary-foreground font-mono font-bold text-lg border-2 border-primary transition-all"
        style={{
          left: "50%",
          top: `${buttonY}%`,
          transform: "translate(-50%, -50%)",
        }}
      >
        CATCH IT
      </button>
    </div>
  );
}
