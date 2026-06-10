"use client";

import { useState } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps {
  onComplete: () => void;
  onFail: () => void;
  failCount: number;
  audio: ReturnType<typeof useAudio>;
}

export function Level1({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [showWrong, setShowWrong] = useState(false);
  const [wrongMessage, setWrongMessage] = useState("");

  const wrongMessages = [
    "WRONG!",
    "Nope!",
    "Try again!",
    "Not that one!",
    "Really?",
    "Too obvious!",
  ];

  const handleBigButtonClick = () => {
    setWrongMessage(wrongMessages[Math.floor(Math.random() * wrongMessages.length)]);
    setShowWrong(true);
    onFail();
    
    setTimeout(() => setShowWrong(false), 1000);
  };

  const handleSecretClick = () => {
    audio.play("win");
    onComplete();
  };

  return (
    <div className="h-full flex flex-col items-center justify-center relative p-8">
      {/* Main instruction */}
      <p className="text-muted-foreground font-mono text-lg mb-8 text-center">
        Click the button to win!
      </p>

      {/* Big obvious WIN button */}
      <button
        onClick={handleBigButtonClick}
        className={`
          px-16 py-8 text-4xl font-mono font-bold uppercase
          bg-primary text-primary-foreground
          border-4 border-primary
          hover:scale-105 transition-transform
          pulse-glow
          ${showWrong ? "shake bg-destructive border-destructive" : ""}
        `}
      >
        {showWrong ? wrongMessage : "WIN"}
      </button>

      {/* Hint after fails */}
      {failCount >= 2 && (
        <p className="mt-8 text-muted-foreground font-mono text-sm opacity-50 text-center">
          Maybe the obvious choice isn&apos;t the right one...
        </p>
      )}

      {/* Secret button - tiny "skip ad" text in corner */}
      <button
        onClick={handleSecretClick}
        className={`
          absolute bottom-4 right-4 
          text-muted-foreground font-mono text-xs
          hover:text-foreground transition-colors
          opacity-30 hover:opacity-100
          ${failCount >= 3 ? "opacity-50" : ""}
        `}
      >
        skip ad
      </button>

      {/* Another red herring */}
      <button
        onClick={handleBigButtonClick}
        className="absolute top-4 left-4 text-muted-foreground font-mono text-xs opacity-20 hover:opacity-50"
      >
        close
      </button>
    </div>
  );
}
