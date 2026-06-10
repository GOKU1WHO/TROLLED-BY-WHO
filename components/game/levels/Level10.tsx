"use client";

import { useState, useEffect } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps {
  onComplete: () => void;
  onFail: () => void;
  failCount: number;
  audio: ReturnType<typeof useAudio>;
}

export function Level10({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [stage, setStage] = useState<"prize" | "crash" | "input">("prize");
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [isGlitching, setIsGlitching] = useState(false);

  const secretPhrase = "I ACTUALLY WON";

  const handleClaimPrize = () => {
    audio.playGlitch();
    setIsGlitching(true);
    
    setTimeout(() => {
      setStage("crash");
      setIsGlitching(false);
    }, 1000);
  };

  const handleCrashClick = () => {
    onFail();
    audio.play("wrong");
  };

  const handleInputSubmit = () => {
    if (input.toUpperCase() === secretPhrase) {
      audio.play("win");
      onComplete();
    } else {
      audio.play("wrong");
      onFail();
      setError("Invalid recovery code");
      setTimeout(() => setError(""), 2000);
    }
  };

  // Show input field after a few fails on crash screen
  useEffect(() => {
    if (stage === "crash" && failCount >= 2) {
      const timer = setTimeout(() => {
        setStage("input");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [stage, failCount]);

  // Prize screen
  if (stage === "prize") {
    return (
      <div className={`h-full flex flex-col items-center justify-center p-8 ${isGlitching ? "glitch-text shake" : ""}`}>
        <div className="text-center mb-8">
          <h2 className="text-4xl font-mono font-bold text-primary mb-4 rgb-split">
            CONGRATULATIONS!
          </h2>
          <p className="text-foreground font-mono text-lg">
            You&apos;ve completed all 9 levels!
          </p>
          <p className="text-muted-foreground font-mono text-sm mt-2">
            Click below to claim your prize
          </p>
        </div>

        <button
          onClick={handleClaimPrize}
          className="px-12 py-6 text-2xl font-mono font-bold uppercase bg-primary text-primary-foreground border-2 border-primary hover:scale-105 transition-transform pulse-glow"
        >
          CLAIM PRIZE
        </button>

        {/* Trophy decoration */}
        <div className="mt-8 text-6xl">
          <span className="inline-block animate-bounce">🏆</span>
        </div>
      </div>
    );
  }

  // Fake crash screen (BSOD style)
  if (stage === "crash") {
    return (
      <div
        onClick={handleCrashClick}
        className="h-full flex flex-col items-center justify-center p-8 fake-bsod cursor-pointer"
      >
        <div className="text-center max-w-2xl">
          <p className="text-9xl mb-8">:(</p>
          <h2 className="text-2xl font-mono mb-4">
            Your game ran into a problem and needs to restart.
          </h2>
          <p className="font-mono text-sm mb-8">
            We&apos;re just collecting some error info, and then we&apos;ll restart for you.
          </p>
          
          <div className="text-left font-mono text-sm space-y-2">
            <p>Stop code: TROLL_OVERFLOW</p>
            <p>Error: 0x00000T4011</p>
            <p>Progress: 100% lost</p>
          </div>

          <div className="mt-8 text-xs opacity-50">
            Click anywhere to acknowledge your defeat
          </div>

          {/* Hint */}
          {failCount >= 3 && (
            <p className="mt-8 text-sm opacity-70">
              Wait... there might be a recovery option...
            </p>
          )}
        </div>
      </div>
    );
  }

  // Recovery input screen
  return (
    <div className="h-full flex flex-col items-center justify-center p-8 fake-bsod">
      <div className="text-center max-w-md">
        <h2 className="text-2xl font-mono mb-4">
          RECOVERY MODE
        </h2>
        <p className="font-mono text-sm mb-8">
          Enter recovery code to restore your victory:
        </p>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter code..."
          className="w-full p-3 font-mono text-black bg-white border-2 border-white mb-4"
          onKeyDown={(e) => {
            if (e.key === "Enter") handleInputSubmit();
          }}
        />

        {error && (
          <p className="text-red-300 font-mono text-sm mb-4">{error}</p>
        )}

        <button
          onClick={handleInputSubmit}
          className="px-8 py-3 font-mono font-bold bg-white text-[#0078d7] hover:bg-gray-100"
        >
          SUBMIT
        </button>

        {/* Hints */}
        <div className="mt-8 text-xs opacity-50 space-y-2">
          {failCount >= 3 && (
            <p>Hint: What phrase would confirm your victory?</p>
          )}
          {failCount >= 5 && (
            <p>Hint: &quot;I ACTUALLY...&quot;</p>
          )}
          {failCount >= 7 && (
            <p className="text-yellow-300">Code: {secretPhrase}</p>
          )}
        </div>
      </div>
    </div>
  );
}
