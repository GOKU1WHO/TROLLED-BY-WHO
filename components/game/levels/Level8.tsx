"use client";

import { useState, useEffect, useRef } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps {
  onComplete: () => void;
  onFail: () => void;
  failCount: number;
  audio: ReturnType<typeof useAudio>;
}

export function Level8({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [timeLeft, setTimeLeft] = useState(10);
  const [isRunning, setIsRunning] = useState(true);
  const [hasClicked, setHasClicked] = useState(false);
  const [distractions, setDistractions] = useState<Array<{ id: number; x: number; y: number; text: string }>>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const distractionIdRef = useRef(0);

  const distractionTexts = [
    "CLICK ME!",
    "FREE PRIZE!",
    "YOU WON!",
    "CLICK NOW!",
    "DON'T MISS OUT!",
    "LIMITED TIME!",
    "URGENT!",
    "WINNER!",
  ];

  // Timer that runs at 0.5x speed (10 "seconds" = 20 real seconds)
  useEffect(() => {
    if (isRunning && !hasClicked) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          const newTime = prev - 0.5; // Half speed
          if (newTime <= 0) {
            setIsRunning(false);
            audio.play("win");
            setTimeout(onComplete, 500);
            return 0;
          }
          return newTime;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, hasClicked, audio, onComplete]);

  // Spawn distractions
  useEffect(() => {
    if (isRunning && !hasClicked) {
      const spawnDistraction = () => {
        const id = distractionIdRef.current++;
        const x = Math.random() * 70 + 15;
        const y = Math.random() * 60 + 20;
        const text = distractionTexts[Math.floor(Math.random() * distractionTexts.length)];
        
        setDistractions((prev) => [...prev, { id, x, y, text }]);
        
        // Remove after 2 seconds
        setTimeout(() => {
          setDistractions((prev) => prev.filter((d) => d.id !== id));
        }, 2000);
      };

      const interval = setInterval(spawnDistraction, 1500);
      return () => clearInterval(interval);
    }
  }, [isRunning, hasClicked, distractionTexts]);

  const handleButtonClick = () => {
    if (!hasClicked) {
      setHasClicked(true);
      setIsRunning(false);
      audio.play("wrong");
      onFail();
    }
  };

  const handleDistractionClick = () => {
    audio.play("wrong");
    onFail();
  };

  const handleRetry = () => {
    setHasClicked(false);
    setTimeLeft(10);
    setIsRunning(true);
    setDistractions([]);
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Timer display */}
      <div className="text-center mb-8">
        <p className="text-muted-foreground font-mono text-sm mb-2">
          DO NOT CLICK FOR:
        </p>
        <div className={`text-6xl font-mono font-bold ${timeLeft <= 3 ? "text-destructive flicker" : "text-foreground"}`}>
          {Math.ceil(timeLeft)}
        </div>
        <p className="text-muted-foreground font-mono text-sm mt-2">
          seconds
        </p>
      </div>

      {/* The button to NOT click */}
      {!hasClicked ? (
        <button
          onClick={handleButtonClick}
          className="px-12 py-6 text-2xl font-mono font-bold uppercase bg-destructive text-destructive-foreground border-2 border-destructive hover:scale-105 transition-transform pulse-glow"
        >
          DO NOT CLICK
        </button>
      ) : (
        <div className="text-center">
          <p className="text-destructive font-mono text-2xl mb-4 glitch-text">
            YOU CLICKED!
          </p>
          <button
            onClick={handleRetry}
            className="px-6 py-3 font-mono text-sm border border-border hover:border-foreground transition-colors"
          >
            TRY AGAIN
          </button>
        </div>
      )}

      {/* Hint about slow timer */}
      {failCount >= 2 && !hasClicked && (
        <p className="mt-8 text-muted-foreground font-mono text-sm opacity-50 text-center">
          That timer seems a bit slow...
        </p>
      )}

      {failCount >= 4 && !hasClicked && (
        <p className="mt-2 text-muted-foreground font-mono text-xs opacity-30 text-center">
          Just be VERY patient
        </p>
      )}

      {/* Distracting popups */}
      {distractions.map((d) => (
        <button
          key={d.id}
          onClick={handleDistractionClick}
          className="absolute px-4 py-2 bg-accent text-accent-foreground font-mono text-sm font-bold animate-bounce border-2 border-accent"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            transform: "translate(-50%, -50%)",
          }}
        >
          {d.text}
        </button>
      ))}

      {/* Actual time remaining (hidden) */}
      {failCount >= 6 && !hasClicked && (
        <div className="absolute bottom-8 right-8 text-muted-foreground font-mono text-xs opacity-30">
          Real time: {Math.ceil(timeLeft * 2)}s
        </div>
      )}
    </div>
  );
}
