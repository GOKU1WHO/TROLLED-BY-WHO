"use client";

import { useState } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface StartScreenProps {
  onStart: () => void;
  audio: ReturnType<typeof useAudio>;
}

export function StartScreen({ onStart, audio }: StartScreenProps) {
  const [isHovering, setIsHovering] = useState(false);

  const handleStart = () => {
    audio.initAudio();
    audio.play("click");
    onStart();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      {/* Title */}
      <h1 className="text-5xl md:text-7xl font-mono font-bold text-foreground mb-4 glitch-text text-center">
        CLICK TO WIN
      </h1>
      
      <p className="text-muted-foreground font-mono text-lg mb-2 text-center">
        A simple game about clicking buttons.
      </p>
      
      <p className="text-muted-foreground font-mono text-sm mb-12 text-center">
        How hard can it be?
      </p>

      {/* Start button */}
      <button
        onClick={handleStart}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className={`
          relative px-12 py-6 text-2xl font-mono font-bold uppercase
          bg-primary text-primary-foreground
          border-2 border-primary
          transition-all duration-200
          ${isHovering ? "pulse-glow scale-105" : ""}
        `}
      >
        START GAME
        
        {/* Glitch layers */}
        {isHovering && (
          <>
            <span className="absolute inset-0 flex items-center justify-center text-[#ff00ff] opacity-50 translate-x-[2px]">
              START GAME
            </span>
            <span className="absolute inset-0 flex items-center justify-center text-[#00ffff] opacity-50 -translate-x-[2px]">
              START GAME
            </span>
          </>
        )}
      </button>

      {/* Decorative text */}
      <div className="mt-16 text-muted-foreground font-mono text-xs text-center space-y-2">
        <p>40 EXTREME levels of clicking chaos!</p>
        <p className="opacity-50">maximum troll energy</p>
        <p className="text-accent text-xs">After 50 fails, we'll take pity on you</p>
      </div>

      {/* Warning flicker */}
      <div className="fixed bottom-8 left-0 right-0 text-center">
        <p className="text-muted-foreground font-mono text-xs flicker opacity-30">
          TRUST NOTHING
        </p>
      </div>
    </div>
  );
}
