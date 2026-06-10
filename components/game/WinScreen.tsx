"use client";

import { useEffect, useState } from "react";
import type { GameState } from "@/hooks/useGameState";
import type { useAudio } from "@/hooks/useAudio";

interface WinScreenProps {
  state: GameState;
  onPlayAgain: () => void;
  audio: ReturnType<typeof useAudio>;
}

export function WinScreen({ state, onPlayAgain, audio }: WinScreenProps) {
  const [showStats, setShowStats] = useState(false);

  useEffect(() => {
    // Play victory sound and show stats after delay
    audio.playFakeVictory();
    setTimeout(() => setShowStats(true), 1000);
  }, [audio]);

  const getTitle = () => {
    if (state.skipsUsed === 0 && state.totalAttempts < 20) {
      return "IMPOSSIBLE!";
    }
    if (state.skipsUsed > 5) {
      return "YOU... WON?";
    }
    if (state.totalAttempts > 100) {
      return "FINALLY!";
    }
    return "YOU WIN!";
  };

  const getMessage = () => {
    if (state.skipsUsed === 0 && state.totalAttempts < 20) {
      return "Are you a wizard? Nobody beats this game that easily.";
    }
    if (state.skipsUsed > 5) {
      return "Well, technically you skipped most of it, but sure...";
    }
    if (state.totalAttempts > 100) {
      return "After all that suffering, you made it. Was it worth it?";
    }
    return "You actually beat the troll game. Respect.";
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
      {/* Glitchy victory text */}
      <h1 className="text-5xl md:text-7xl font-mono font-bold text-primary mb-4 rgb-split">
        {getTitle()}
      </h1>

      <p className="text-foreground font-mono text-lg mb-8 max-w-md">
        {getMessage()}
      </p>

      {/* Stats */}
      {showStats && (
        <div className="bg-card border border-border p-6 mb-8 font-mono">
          <h3 className="text-xl text-foreground mb-4">YOUR STATS</h3>
          <div className="space-y-2 text-left">
            <div className="flex justify-between gap-8">
              <span className="text-muted-foreground">Total Fails:</span>
              <span className="text-destructive">{state.totalAttempts}</span>
            </div>
            <div className="flex justify-between gap-8">
              <span className="text-muted-foreground">Levels Skipped:</span>
              <span className="text-destructive">{state.skipsUsed}</span>
            </div>
            <div className="flex justify-between gap-8">
              <span className="text-muted-foreground">Levels Completed:</span>
              <span className="text-primary">{state.completedLevels.length}</span>
            </div>
          </div>
          
          {/* Shame score */}
          <div className="mt-6 pt-4 border-t border-border">
            <p className="text-muted-foreground text-sm">Shame Score:</p>
            <p className="text-3xl text-accent">
              {state.totalAttempts + state.skipsUsed * 10}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              (lower is better... obviously)
            </p>
          </div>
        </div>
      )}

      {/* Play again button */}
      <button
        onClick={onPlayAgain}
        className="px-8 py-4 font-mono font-bold text-lg bg-primary text-primary-foreground border-2 border-primary hover:bg-primary/80 transition-all pulse-glow"
      >
        PLAY AGAIN?
      </button>

      <p className="mt-4 text-muted-foreground font-mono text-sm">
        (You know you want to)
      </p>
    </div>
  );
}
