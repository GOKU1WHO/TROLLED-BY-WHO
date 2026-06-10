"use client";

import { useState, useEffect } from "react";
import { LevelProps } from "@/lib/types";

export function Level15({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [size, setSize] = useState(100);
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSize((prev) => Math.max(20, prev - 0.5));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const handleClick = () => {
    audio.play("win");
    onComplete();
  };

  const handleMiss = () => {
    audio.play("wrong");
    onFail();
    setClickCount((prev) => prev + 1);
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-background relative"
      onClick={handleMiss}
    >
      <div className="absolute top-4 left-4 font-mono text-sm text-muted-foreground">
        <p>THE BUTTON IS SHRINKING</p>
        <p>Size: {Math.round(size)}px</p>
        <p>Misses: {clickCount}</p>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          handleClick();
        }}
        className="absolute px-6 py-3 bg-primary text-primary-foreground font-mono font-bold border-2 border-primary transition-all"
        style={{
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: `${size}px`,
          height: `${size * 0.6}px`,
          fontSize: `${size * 0.2}px`,
          opacity: size > 30 ? 1 : 0.5,
        }}
      >
        CLICK
      </button>

      {size < 40 && (
        <div className="absolute bottom-4 right-4 font-mono text-xs text-accent animate-pulse">
          You can still catch it...
        </div>
      )}
    </div>
  );
}
