"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps {
  onComplete: () => void;
  onFail: () => void;
  failCount: number;
  audio: ReturnType<typeof useAudio>;
}

export function Level2({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [buttonPosition, setButtonPosition] = useState({ x: 50, y: 50 });
  const [speed, setSpeed] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const moveButton = useCallback(() => {
    const newX = Math.random() * 70 + 15; // 15-85%
    const newY = Math.random() * 60 + 20; // 20-80%
    setButtonPosition({ x: newX, y: newY });
    setSpeed((prev) => Math.min(prev + 0.2, 3)); // Gets faster
    onFail();
  }, [onFail]);

  const handleMouseEnter = () => {
    audio.play("whoosh");
    moveButton();
  };

  const handleClick = () => {
    // If they somehow clicked it, they probably used keyboard
    audio.play("win");
    onComplete();
  };

  // Handle keyboard - Enter/Space to win
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        audio.play("win");
        onComplete();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [audio, onComplete]);

  return (
    <div
      ref={containerRef}
      className="h-full flex flex-col items-center justify-center relative p-8"
    >
      {/* Instruction */}
      <p className="text-muted-foreground font-mono text-lg mb-8 text-center absolute top-8">
        Click the button to win!
      </p>

      {/* Moving button */}
      <button
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        className="absolute px-8 py-4 text-xl font-mono font-bold uppercase bg-primary text-primary-foreground border-2 border-primary hover:bg-primary/80"
        style={{
          left: `${buttonPosition.x}%`,
          top: `${buttonPosition.y}%`,
          transform: "translate(-50%, -50%)",
          transition: `all ${0.3 / speed}s ease-out`,
        }}
      >
        CLICK ME
      </button>

      {/* Hint after fails */}
      {failCount >= 3 && (
        <p className="absolute bottom-8 text-muted-foreground font-mono text-sm opacity-50 text-center">
          Maybe try a different input method...
        </p>
      )}

      {failCount >= 5 && (
        <p className="absolute bottom-16 text-muted-foreground font-mono text-xs opacity-30 text-center">
          HINT: Your keyboard has more than just letters
        </p>
      )}

      {/* Speed indicator for fun */}
      {speed > 1.5 && (
        <div className="absolute top-20 right-8 text-destructive font-mono text-sm">
          Speed: {speed.toFixed(1)}x
        </div>
      )}
    </div>
  );
}
