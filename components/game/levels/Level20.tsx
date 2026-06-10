"use client";

import { useState } from "react";
import { LevelProps } from "@/lib/types";

export function Level20({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [displayX, setDisplayX] = useState(50);
  const [displayY, setDisplayY] = useState(50);

  const handleClick = (clientX: number, clientY: number) => {
    // Swap the coordinates - what you see is backwards
    const clickX = (clientY / window.innerHeight) * 100;
    const clickY = (clientX / window.innerWidth) * 100;

    const distance = Math.sqrt(Math.pow(clickX - 50, 2) + Math.pow(clickY - 50, 2));

    if (distance < 8) {
      audio.play("win");
      onComplete();
    } else {
      audio.play("wrong");
      onFail();
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-background relative"
      onMouseMove={(e) => {
        setDisplayX((e.clientX / window.innerWidth) * 100);
        setDisplayY((e.clientY / window.innerHeight) * 100);
      }}
      onClick={(e) => handleClick(e.clientX, e.clientY)}
    >
      <div className="absolute top-4 left-4 font-mono text-sm text-muted-foreground">
        <p>SWAPPED COORDINATES</p>
        <p>X and Y are confused</p>
        <p>Display X: {Math.round(displayX)}</p>
        <p>Display Y: {Math.round(displayY)}</p>
      </div>

      <div className="absolute px-8 py-4 bg-primary text-primary-foreground font-mono font-bold text-lg border-2 border-primary pointer-events-none"
        style={{
          left: `${displayX}%`,
          top: `${displayY}%`,
          transform: "translate(-50%, -50%)",
        }}
      >
        CLICK ME
      </div>

      {/* Real hitbox at center */}
      <div
        className="absolute w-12 h-12 cursor-pointer"
        style={{
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          background: "rgba(0,255,65,0.05)",
          border: "1px dashed #00ff41",
        }}
      />
    </div>
  );
}
