"use client";

import { useState, useEffect, useCallback } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps {
  onComplete: () => void;
  onFail: () => void;
  failCount: number;
  audio: ReturnType<typeof useAudio>;
}

const MAZE_SIZE = 7;
const GOAL = { x: 5, y: 5 };

export function Level3({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [playerPos, setPlayerPos] = useState({ x: 1, y: 1 });
  const [isReversed, setIsReversed] = useState(true);
  const [showReversedIndicator, setShowReversedIndicator] = useState(false);

  // Simple maze layout (1 = wall, 0 = path)
  const maze = [
    [1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 1, 0, 1],
    [1, 1, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1],
  ];

  const movePlayer = useCallback((dx: number, dy: number) => {
    // Apply reversal if active
    const actualDx = isReversed ? -dx : dx;
    const actualDy = isReversed ? -dy : dy;

    const newX = playerPos.x + actualDx;
    const newY = playerPos.y + actualDy;

    // Check bounds
    if (newX < 0 || newX >= MAZE_SIZE || newY < 0 || newY >= MAZE_SIZE) {
      audio.play("wrong");
      onFail();
      return;
    }

    // Check wall collision
    if (maze[newY][newX] === 1) {
      audio.play("wrong");
      onFail();
      return;
    }

    audio.play("click");
    setPlayerPos({ x: newX, y: newY });

    // Check win
    if (newX === GOAL.x && newY === GOAL.y) {
      audio.play("win");
      onComplete();
    }
  }, [playerPos, isReversed, audio, onFail, onComplete, maze]);

  // Handle keyboard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp":
        case "w":
          e.preventDefault();
          movePlayer(0, -1);
          break;
        case "ArrowDown":
        case "s":
          e.preventDefault();
          movePlayer(0, 1);
          break;
        case "ArrowLeft":
        case "a":
          e.preventDefault();
          movePlayer(-1, 0);
          break;
        case "ArrowRight":
        case "d":
          e.preventDefault();
          movePlayer(1, 0);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [movePlayer]);

  // Randomly swap controls back to normal briefly (troll)
  useEffect(() => {
    if (failCount > 3 && Math.random() > 0.7) {
      const interval = setInterval(() => {
        if (Math.random() > 0.5) {
          setIsReversed((prev) => !prev);
          setShowReversedIndicator(true);
          setTimeout(() => setShowReversedIndicator(false), 500);
        }
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [failCount]);

  return (
    <div className="h-full flex flex-col items-center justify-center p-8">
      {/* Instructions */}
      <p className="text-muted-foreground font-mono text-sm mb-4 text-center">
        Use arrow keys or WASD to reach the goal
      </p>

      {/* Reversed indicator */}
      {showReversedIndicator && (
        <div className="absolute top-20 text-accent font-mono text-lg glitch-text">
          CONTROLS CHANGED!
        </div>
      )}

      {/* Maze grid */}
      <div
        className="grid gap-1 bg-card p-2 border border-border"
        style={{ gridTemplateColumns: `repeat(${MAZE_SIZE}, 1fr)` }}
      >
        {maze.map((row, y) =>
          row.map((cell, x) => {
            const isPlayer = playerPos.x === x && playerPos.y === y;
            const isGoal = GOAL.x === x && GOAL.y === y;
            const isWall = cell === 1;

            return (
              <div
                key={`${x}-${y}`}
                className={`
                  w-8 h-8 md:w-10 md:h-10 flex items-center justify-center
                  border border-border/50 transition-colors
                  ${isWall ? "bg-muted" : "bg-background"}
                  ${isGoal && !isPlayer ? "bg-primary/30 pulse-glow" : ""}
                  ${isPlayer ? "bg-accent" : ""}
                `}
              >
                {isPlayer && (
                  <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-foreground" />
                )}
                {isGoal && !isPlayer && (
                  <span className="text-primary text-lg">X</span>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Hint */}
      {failCount >= 2 && (
        <p className="mt-6 text-muted-foreground font-mono text-sm opacity-50 text-center">
          Something feels... backwards
        </p>
      )}

      {failCount >= 5 && (
        <p className="mt-2 text-muted-foreground font-mono text-xs opacity-30 text-center">
          Press the OPPOSITE direction you want to go
        </p>
      )}

      {/* Mobile controls */}
      <div className="mt-6 grid grid-cols-3 gap-2 md:hidden">
        <div />
        <button
          onClick={() => movePlayer(0, -1)}
          className="p-4 bg-card border border-border text-foreground font-mono"
        >
          UP
        </button>
        <div />
        <button
          onClick={() => movePlayer(-1, 0)}
          className="p-4 bg-card border border-border text-foreground font-mono"
        >
          LEFT
        </button>
        <button
          onClick={() => movePlayer(0, 1)}
          className="p-4 bg-card border border-border text-foreground font-mono"
        >
          DOWN
        </button>
        <button
          onClick={() => movePlayer(1, 0)}
          className="p-4 bg-card border border-border text-foreground font-mono"
        >
          RIGHT
        </button>
      </div>
    </div>
  );
}
