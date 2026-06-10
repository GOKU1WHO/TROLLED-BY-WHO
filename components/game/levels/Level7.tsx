"use client";

import { useState, useEffect } from "react";
import { FakeWinScreen } from "../FakeWinScreen";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps {
  onComplete: () => void;
  onFail: () => void;
  failCount: number;
  audio: ReturnType<typeof useAudio>;
}

export function Level7({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [stage, setStage] = useState(0);
  const [showFakeWin, setShowFakeWin] = useState(false);
  const [buttonClicks, setButtonClicks] = useState(0);

  const stages = [
    { instruction: "Click the button to win!", buttonText: "WIN" },
    { instruction: "Click again to confirm!", buttonText: "CONFIRM WIN" },
    { instruction: "One more time!", buttonText: "CLAIM PRIZE" },
    { instruction: "Are you sure?", buttonText: "YES, I WON!" },
  ];

  const handleMainButtonClick = () => {
    setButtonClicks((prev) => prev + 1);

    if (stage < 3) {
      // Show fake win, then move to next stage
      audio.playFakeVictory();
      setShowFakeWin(true);
    } else {
      // Stage 3 - clicking the main button still fails
      audio.play("wrong");
      onFail();
    }
  };

  const handleFakeWinDismiss = () => {
    setShowFakeWin(false);
    audio.playSadTrombone();
    onFail();
    setStage((prev) => prev + 1);
  };

  const handleSecretClick = () => {
    audio.play("win");
    onComplete();
  };

  // Reset if too many clicks without progressing
  useEffect(() => {
    if (buttonClicks > 10 && stage < 3) {
      setButtonClicks(0);
    }
  }, [buttonClicks, stage]);

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 relative">
      {/* Stage indicator */}
      <div className="absolute top-8 left-8 font-mono text-xs text-muted-foreground">
        Attempt: {buttonClicks}
      </div>

      {/* Instruction */}
      <p className="text-foreground font-mono text-xl mb-8 text-center">
        {stages[Math.min(stage, 3)].instruction}
      </p>

      {/* Main button */}
      <button
        onClick={handleMainButtonClick}
        className={`
          px-12 py-6 text-2xl font-mono font-bold uppercase
          bg-primary text-primary-foreground
          border-2 border-primary
          hover:scale-105 transition-transform
          ${stage >= 2 ? "pulse-glow" : ""}
        `}
      >
        {stages[Math.min(stage, 3)].buttonText}
      </button>

      {/* Trust message after fake wins */}
      {stage >= 1 && (
        <p className="mt-6 text-muted-foreground font-mono text-sm opacity-70">
          {stage === 1 && "That was weird... try again?"}
          {stage === 2 && "Okay, THIS time it will work!"}
          {stage >= 3 && "This game might have trust issues..."}
        </p>
      )}

      {/* Secret "Are you sure?" link - only appears after 3 fake wins */}
      {stage >= 3 && (
        <button
          onClick={handleSecretClick}
          className="mt-8 text-muted-foreground font-mono text-xs opacity-30 hover:opacity-100 transition-opacity underline"
        >
          Are you sure you won?
        </button>
      )}

      {/* Hint */}
      {failCount >= 4 && stage >= 3 && (
        <p className="absolute bottom-8 text-muted-foreground font-mono text-xs opacity-50 text-center">
          Look for small text that questions your victory...
        </p>
      )}

      {/* Fake win overlay */}
      {showFakeWin && (
        <FakeWinScreen
          onDismiss={handleFakeWinDismiss}
          duration={1500}
          message={stage === 0 ? "YOU WIN!" : stage === 1 ? "VICTORY!" : "AMAZING!"}
        />
      )}

      {/* Counter of fake wins */}
      {stage > 0 && (
        <div className="absolute bottom-8 right-8 font-mono text-xs text-destructive">
          Fake wins: {stage}
        </div>
      )}
    </div>
  );
}
