"use client";

import { useState } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps {
  onComplete: () => void;
  onFail: () => void;
  failCount: number;
  audio: ReturnType<typeof useAudio>;
}

export function Level26({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    if (!clicked) {
      onComplete();
      audio.play("win");
      setClicked(true);
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-background to-background/50">
      <div className="relative w-32 h-32">
        {/* Fake button 1 */}
        <button className="absolute inset-0 px-8 py-4 bg-destructive text-foreground font-bold rounded-lg opacity-20" disabled>
          FAKE
        </button>
        {/* Fake button 2 */}
        <button className="absolute inset-0 px-8 py-4 bg-accent text-foreground font-bold rounded-lg opacity-30 scale-75" disabled>
          FAKE
        </button>
        {/* Real button */}
        <button
          onClick={handleClick}
          className="absolute inset-0 px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg hover:scale-110 transition-transform"
        >
          REAL
        </button>
      </div>
    </div>
  );
}
