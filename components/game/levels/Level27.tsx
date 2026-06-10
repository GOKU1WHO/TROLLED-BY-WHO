"use client";

import { useState } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps {
  onComplete: () => void;
  onFail: () => void;
  failCount: number;
  audio: ReturnType<typeof useAudio>;
}

export function Level27({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [clicked, setClicked] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (x > rect.width * 0.3 && x < rect.width * 0.7 && y > rect.height * 0.6) {
      if (!clicked) {
        onComplete();
        audio.play("win");
        setClicked(true);
      }
    } else {
      audio.play("wrong");
      onFail();
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-background gap-8">
      <div className="text-muted-foreground font-mono text-sm">Click the SHADOW below, not the button!</div>
      <div className="relative" onClickCapture={handleClick}>
        <button className="px-12 py-6 bg-primary text-primary-foreground font-bold text-lg rounded-lg">
          BUTTON
        </button>
        <div className="absolute left-1/2 top-full mt-2 -translate-x-1/2 w-24 h-4 bg-black/20 rounded-full blur-md" />
      </div>
    </div>
  );
}
