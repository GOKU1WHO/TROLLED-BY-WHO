"use client";

import { useState } from "react";
import { LevelProps } from "@/lib/types";

export function Level21({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [attempts, setAttempts] = useState(0);

  const handleRightClick = (e: React.MouseEvent) => {
    e.preventDefault();
    audio.play("win");
    onComplete();
  };

  const handleLeftClick = () => {
    audio.play("wrong");
    onFail();
    setAttempts((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative">
      <div className="absolute top-4 left-4 font-mono text-sm text-muted-foreground">
        <p>LEFT CLICK DISABLED</p>
        <p>Attempts: {attempts}</p>
      </div>

      <div className="flex flex-col items-center gap-8">
        <h1 className="font-mono text-3xl font-bold text-neon-green text-center">
          RIGHT-CLICK ONLY!
        </h1>

        <button
          onClick={handleLeftClick}
          onContextMenu={handleRightClick}
          className="px-12 py-6 bg-primary text-primary-foreground font-mono font-bold text-xl border-3 border-primary hover:scale-110 transition-transform"
          style={{
            cursor: "context-menu",
          }}
        >
          CLICK HERE
        </button>

        <p className="font-mono text-sm text-muted-foreground text-center max-w-md">
          (You have another mouse button... use it!)
        </p>
      </div>
    </div>
  );
}
