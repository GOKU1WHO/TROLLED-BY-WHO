"use client";

import { useState } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps {
  onComplete: () => void;
  onFail: () => void;
  failCount: number;
  audio: ReturnType<typeof useAudio>;
}

export function Level5({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [isHovering, setIsHovering] = useState(false);
  const [clickedWrong, setClickedWrong] = useState(false);

  const handleInvisibleClick = () => {
    audio.play("win");
    onComplete();
  };

  const handleBackgroundClick = () => {
    audio.play("wrong");
    onFail();
    setClickedWrong(true);
    setTimeout(() => setClickedWrong(false), 500);
  };

  // Calculate opacity based on fail count
  const getButtonOpacity = () => {
    if (failCount >= 6) return 0.15;
    if (failCount >= 4) return 0.08;
    if (failCount >= 2) return 0.03;
    return 0;
  };

  return (
    <div
      className={`h-full flex flex-col items-center justify-center p-8 relative ${clickedWrong ? "shake" : ""}`}
      onClick={handleBackgroundClick}
    >
      {/* Instruction */}
      <p className="text-foreground font-mono text-xl mb-8 text-center">
        Click the button to continue
      </p>

      {/* Invisible button - positioned center */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          handleInvisibleClick();
        }}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className="w-48 h-16 border-2 transition-all duration-200"
        style={{
          opacity: isHovering ? Math.max(getButtonOpacity(), 0.3) : getButtonOpacity(),
          borderColor: isHovering ? "var(--primary)" : "var(--border)",
          cursor: isHovering ? "pointer" : "default",
        }}
      >
        <span
          style={{
            opacity: isHovering ? 0.5 : getButtonOpacity() * 3,
          }}
          className="font-mono text-foreground"
        >
          CONTINUE
        </span>
      </button>

      {/* Hint about cursor */}
      {failCount >= 1 && (
        <p className="mt-8 text-muted-foreground font-mono text-sm opacity-50 text-center">
          The button exists... you just can&apos;t see it
        </p>
      )}

      {failCount >= 3 && (
        <p className="mt-2 text-muted-foreground font-mono text-xs opacity-30 text-center">
          Watch your cursor carefully as you move it around
        </p>
      )}

      {failCount >= 5 && (
        <p className="mt-2 text-accent font-mono text-xs text-center">
          HINT: The button is in the CENTER of the screen
        </p>
      )}

      {/* Wrong click indicator */}
      {clickedWrong && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-destructive font-mono text-2xl pointer-events-none">
          WRONG SPOT!
        </div>
      )}

      {/* Decorative fake buttons to mislead */}
      <div className="absolute bottom-20 flex gap-4 pointer-events-none opacity-20">
        <div className="px-6 py-2 border border-muted-foreground font-mono text-muted-foreground">
          BUTTON 1
        </div>
        <div className="px-6 py-2 border border-muted-foreground font-mono text-muted-foreground">
          BUTTON 2
        </div>
        <div className="px-6 py-2 border border-muted-foreground font-mono text-muted-foreground">
          BUTTON 3
        </div>
      </div>
    </div>
  );
}
