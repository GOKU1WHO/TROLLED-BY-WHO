"use client";

import { useState } from "react";
import { LevelProps } from "@/lib/types";

export function Level12({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [clickCount, setClickCount] = useState(0);
  const [buttonPos, setButtonPos] = useState({ x: 50, y: 50 });
  const [feedback, setFeedback] = useState("");

  const handleSingleClick = () => {
    audio.play("wrong");
    onFail();
    setClickCount(0);
    setFeedback("ONE CLICK ISN'T ENOUGH!");
  };

  const handleDoubleClick = () => {
    setClickCount((prev) => {
      const newCount = prev + 1;
      if (newCount >= 2) {
        audio.play("win");
        onComplete();
      } else {
        setFeedback("NEED ONE MORE CLICK!");
      }
      return newCount;
    });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative">
      <div className="flex flex-col items-center gap-8">
        <h1 className="font-mono text-3xl font-bold text-neon-green text-center">
          DOUBLE-CLICK THE BUTTON!
        </h1>

        <button
          onDoubleClick={handleDoubleClick}
          onClick={handleSingleClick}
          className="px-12 py-6 bg-primary text-primary-foreground font-mono font-bold text-xl border-3 border-primary hover:scale-110 transition-transform active:scale-95"
          style={{
            cursor: "pointer",
          }}
        >
          CLICK ME TWICE
        </button>

        {feedback && (
          <p
            className="font-mono text-lg animate-pulse"
            style={{
              color: clickCount >= 2 ? "#00ff41" : "#ff0000",
              textShadow: `0 0 10px ${clickCount >= 2 ? "#00ff41" : "#ff0000"}`,
            }}
          >
            {feedback}
          </p>
        )}

        <p className="font-mono text-sm text-muted-foreground text-center">
          (Single clicks will hurt your feelings)
        </p>
      </div>
    </div>
  );
}
