"use client";

import { useState, useEffect } from "react";
import { LevelProps } from "@/lib/types";

export function Level17({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [ballPos, setBallPos] = useState({ x: 50, y: 30 });
  const [ballVel, setBallVel] = useState({ x: 2, y: 0.5 });
  const [goalHit, setGoalHit] = useState(false);

  const goalX = 80;
  const goalY = 75;
  const ballSize = 20;
  const goalSize = 40;

  useEffect(() => {
    const interval = setInterval(() => {
      setBallPos((prev) => {
        let newX = prev.x + ballVel.x;
        let newY = prev.y + ballVel.y;
        let newVelX = ballVel.x;
        let newVelY = ballVel.y + 0.1; // Gravity

        // Wall bounces
        if (newX < 5) newX = 5;
        if (newX > 95) newX = 95;
        if (newY < 5) newY = 5;
        if (newY > 95) {
          newY = 95;
          newVelY *= -0.7;
        }

        // Check goal collision
        const dist = Math.sqrt(Math.pow(newX - goalX, 2) + Math.pow(newY - goalY, 2));
        if (dist < (ballSize + goalSize) / 2) {
          setGoalHit(true);
        }

        return { x: newX, y: newY };
      });

      setBallVel((prev) => {
        let newVel = { ...prev };
        if (ballPos.x < 5 || ballPos.x > 95) newVel.x *= -1;
        return newVel;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const handlePush = (direction: string) => {
    setBallVel((prev) => {
      const factor = 3;
      switch (direction) {
        case "up":
          return { ...prev, y: prev.y - factor };
        case "down":
          return { ...prev, y: prev.y + factor };
        case "left":
          return { ...prev, x: prev.x - factor };
        case "right":
          return { ...prev, x: prev.x + factor };
        default:
          return prev;
      }
    });
  };

  useEffect(() => {
    if (goalHit) {
      audio.play("win");
      onComplete();
    }
  }, [goalHit, audio, onComplete]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative p-4">
      <div className="absolute top-4 left-4 font-mono text-sm text-muted-foreground">
        <p>PONG BUTTON</p>
        <p>Guide the ball into the goal</p>
      </div>

      {/* Ball */}
      <div
        className="absolute rounded-full bg-neon-green"
        style={{
          left: `${ballPos.x}%`,
          top: `${ballPos.y}%`,
          width: `${ballSize}px`,
          height: `${ballSize}px`,
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 10px #00ff41",
        }}
      />

      {/* Goal */}
      <div
        className="absolute rounded-lg border-2 border-accent bg-accent bg-opacity-10"
        style={{
          left: `${goalX}%`,
          top: `${goalY}%`,
          width: `${goalSize}px`,
          height: `${goalSize}px`,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div className="w-full h-full flex items-center justify-center font-mono text-xs font-bold">
          GOAL
        </div>
      </div>

      {/* Controls */}
      <div className="fixed bottom-4 left-4 flex gap-2 flex-col font-mono text-xs">
        <button
          onClick={() => handlePush("up")}
          className="px-3 py-2 bg-card border border-foreground hover:bg-primary"
        >
          UP
        </button>
        <div className="flex gap-2">
          <button
            onClick={() => handlePush("left")}
            className="px-3 py-2 bg-card border border-foreground hover:bg-primary"
          >
            LEFT
          </button>
          <button
            onClick={() => handlePush("down")}
            className="px-3 py-2 bg-card border border-foreground hover:bg-primary"
          >
            DOWN
          </button>
          <button
            onClick={() => handlePush("right")}
            className="px-3 py-2 bg-card border border-foreground hover:bg-primary"
          >
            RIGHT
          </button>
        </div>
      </div>
    </div>
  );
}
