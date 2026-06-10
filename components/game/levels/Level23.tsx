"use client";

import { useState } from "react";
import { LevelProps } from "@/lib/types";

export function Level23({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [arrowsPressed, setArrowsPressed] = useState<string[]>([]);
  const [feedback, setFeedback] = useState("");

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const key = e.key;

    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(key)) {
      e.preventDefault();

      const newArrows = [...arrowsPressed, key];
      setArrowsPressed(newArrows);

      const pattern = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];

      if (newArrows.length <= pattern.length && newArrows[newArrows.length - 1] === pattern[newArrows.length - 1]) {
        if (newArrows.length === pattern.length) {
          audio.play("win");
          onComplete();
        } else {
          setFeedback("Correct so far!");
        }
      } else {
        audio.play("wrong");
        onFail();
        setArrowsPressed([]);
        setFeedback("Wrong sequence!");
      }
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-background relative"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      autoFocus
    >
      <div className="absolute top-4 left-4 font-mono text-sm text-muted-foreground">
        <p>ARROW KEY SEQUENCE</p>
        <p>Enter the Konami code (but wrong)</p>
      </div>

      <div className="flex flex-col items-center gap-8">
        <h1 className="font-mono text-3xl font-bold text-neon-green text-center">
          PRESS ARROW KEYS
        </h1>

        <div className="font-mono text-lg text-center space-y-4">
          <div className="flex gap-4 justify-center text-2xl">
            <span className={arrowsPressed.length > 4 ? "text-accent" : ""}>↑</span>
            <span className={arrowsPressed.length > 5 ? "text-accent" : ""}>↓</span>
            <span className={arrowsPressed.length > 6 ? "text-accent" : ""}>←</span>
            <span className={arrowsPressed.length > 7 ? "text-accent" : ""}>→</span>
            <span className={arrowsPressed.length > 8 ? "text-accent" : ""}>←</span>
            <span className={arrowsPressed.length > 9 ? "text-accent" : ""}>→</span>
          </div>
          <p className="text-muted-foreground">Progress: {arrowsPressed.length}/10</p>
        </div>

        {feedback && (
          <p
            className="font-mono text-lg animate-pulse"
            style={{
              color: feedback.includes("Correct") ? "#00ff41" : "#ff0000",
            }}
          >
            {feedback}
          </p>
        )}
      </div>
    </div>
  );
}
