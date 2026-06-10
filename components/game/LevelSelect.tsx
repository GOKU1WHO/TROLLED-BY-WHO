"use client";

import { LEVELS } from "@/lib/constants";
import { ChevronLeft, Lock, CheckCircle } from "lucide-react";
import type { GameState } from "@/hooks/useGameState";

interface LevelSelectProps {
  state: GameState;
  onSelectLevel: (level: number) => void;
  onBack: () => void;
}

export function LevelSelect({ state, onSelectLevel, onBack }: LevelSelectProps) {
  return (
    <div className="min-h-screen flex flex-col p-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-mono"
        >
          <ChevronLeft className="w-5 h-5" />
          BACK
        </button>
        <h2 className="text-2xl font-mono font-bold text-foreground glitch-text">
          SELECT LEVEL
        </h2>
      </div>

      {/* Level grid */}
      <div className="flex-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-4xl mx-auto w-full">
        {LEVELS.map((level) => {
          const isUnlocked = state.unlockedLevels.includes(level.id);
          const isCompleted = state.completedLevels.includes(level.id);
          const isCurrent = state.currentLevel === level.id;

          return (
            <button
              key={level.id}
              onClick={() => isUnlocked && onSelectLevel(level.id)}
              disabled={!isUnlocked}
              className={`
                relative aspect-square flex flex-col items-center justify-center
                border-2 font-mono transition-all duration-200
                ${isUnlocked 
                  ? "border-foreground hover:border-accent hover:bg-accent/10 cursor-pointer" 
                  : "border-muted-foreground/30 cursor-not-allowed opacity-50"
                }
                ${isCurrent ? "border-accent bg-accent/10" : ""}
                ${isCompleted ? "border-primary bg-primary/10" : ""}
              `}
            >
              {/* Level number */}
              <span className={`text-3xl font-bold ${isCompleted ? "text-primary" : "text-foreground"}`}>
                {level.id}
              </span>
              
              {/* Level name (truncated) */}
              <span className="text-xs text-muted-foreground mt-2 text-center px-2 line-clamp-2">
                {level.name}
              </span>

              {/* Status icons */}
              <div className="absolute top-2 right-2">
                {!isUnlocked && <Lock className="w-4 h-4 text-muted-foreground" />}
                {isCompleted && <CheckCircle className="w-4 h-4 text-primary" />}
              </div>

              {/* Fail count */}
              {state.failCounts[level.id] && (
                <span className="absolute bottom-2 left-2 text-xs text-destructive">
                  {state.failCounts[level.id]} fails
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Stats */}
      <div className="mt-8 text-center font-mono text-sm text-muted-foreground">
        <p>Completed: {state.completedLevels.length}/40</p>
        <p>Total failures: {state.totalAttempts}</p>
        <p>Hints used: {state.hintsUsed}/3</p>
      </div>
    </div>
  );
}
