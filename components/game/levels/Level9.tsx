"use client";

import { useState, useEffect } from "react";
import type { LevelProps } from "@/lib/types";

export function Level9({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [opacity, setOpacity] = useState(1);
  const [fakeWins, setFakeWins] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);

  useEffect(() => {
    if (!gameStarted) return;

    // Crazy animations
    const interval = setInterval(() => {
      setPosition({
        x: Math.random() * 80 + 10,
        y: Math.random() * 80 + 10,
      });
      setScale(Math.random() * 1.5 + 0.5);
      setRotation(Math.random() * 360);
      setOpacity(Math.random() * 0.5 + 0.5);
    }, 200);

    return () => clearInterval(interval);
  }, [gameStarted]);

  const handleFakeClick = () => {
    audio.play("win");
    setFakeWins(fakeWins + 1);

    // Troll messages
    const messages = [
      "LEVEL COMPLETE!",
      "YOU WIN!",
      "CONGRATS!!!",
      "ACTUALLY NO",
      "JK you failed",
      "TROLLED!!!",
    ];

    alert(messages[Math.floor(Math.random() * messages.length)]);
    
    onFail();
  };

  const handleRealClick = () => {
    if (fakeWins >= 2) {
      audio.play("win");
      onComplete();
    } else {
      handleFakeClick();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-background via-background to-background">
      {/* Seizure-inducing background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `
            linear-gradient(45deg, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff),
            linear-gradient(-45deg, #00ff00, #ff00ff, #00ffff)
          `,
          backgroundSize: "400% 400%",
          animation: "colorCycle 2s linear infinite",
        }}
      />

      {/* Floating decoys */}
      {[...Array(6)].map((_, i) => (
        <button
          key={i}
          onClick={handleFakeClick}
          className="absolute px-6 py-3 bg-accent text-accent-foreground font-mono font-bold border-2 border-accent"
          style={{
            left: `${Math.sin(Date.now() / 1000 + i) * 40 + 50}%`,
            top: `${Math.cos(Date.now() / 1000 + i) * 40 + 50}%`,
            transform: `scale(${Math.sin(Date.now() / 500 + i) * 0.5 + 0.5})`,
            animation: "glitch 0.3s infinite",
          }}
        >
          CLICK ME
        </button>
      ))}

      {/* Real button hidden in chaos */}
      <button
        onClick={handleRealClick}
        className="absolute px-8 py-4 bg-green-600 text-white font-mono font-bold border-3 border-green-400 hover:bg-green-500 transition-all z-50"
        style={{
          left: `${position.x}%`,
          top: `${position.y}%`,
          transform: `translate(-50%, -50%) scale(${scale}) rotate(${rotation}deg)`,
          opacity,
        }}
      >
        {fakeWins >= 2 ? "ACTUAL WIN" : "REAL?"}
      </button>

      {/* Instructions */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center z-40">
        <p className="text-muted-foreground font-mono text-lg mb-2">
          Click the REAL button {fakeWins}/2 times
        </p>
        <p className="text-destructive font-mono text-sm">
          (Good luck finding it in this madness!)
        </p>
      </div>

      {/* Fake button counter */}
      {!gameStarted && (
        <button
          onClick={() => setGameStarted(true)}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-8 py-4 bg-primary text-primary-foreground font-mono font-bold text-xl border-3 border-primary hover:scale-105 transition-transform z-50"
        >
          START CHAOS
        </button>
      )}
    </div>
  );
}
