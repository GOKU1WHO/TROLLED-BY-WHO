"use client";

import { useState, useEffect, useRef } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps {
  onComplete: () => void;
  onFail: () => void;
  failCount: number;
  audio: ReturnType<typeof useAudio>;
}

export function Level4({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [progress, setProgress] = useState(0);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isStuck, setIsStuck] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const errorMessages = [
    "Error: Connection timed out",
    "Warning: Server not responding",
    "Error: Unable to complete request",
    "Warning: Please wait longer",
    "Error: Your patience is insufficient",
  ];

  // Fake loading progress - gets stuck at 99%
  useEffect(() => {
    if (!isStuck) {
      intervalRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 99) {
            setIsStuck(true);
            return 99;
          }
          // Slow down as it gets closer to 99
          const increment = Math.max(0.1, (99 - prev) / 50);
          return Math.min(99, prev + increment);
        });
      }, 100);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isStuck]);

  // Random error popups
  useEffect(() => {
    if (isStuck && failCount >= 1) {
      const showRandomError = () => {
        if (Math.random() > 0.5) {
          setErrorMessage(errorMessages[Math.floor(Math.random() * errorMessages.length)]);
          setShowError(true);
          setTimeout(() => setShowError(false), 2000);
        }
      };

      const interval = setInterval(showRandomError, 4000);
      return () => clearInterval(interval);
    }
  }, [isStuck, failCount, errorMessages]);

  const handleCancelClick = () => {
    // Reset progress (troll)
    audio.play("wrong");
    onFail();
    setProgress(0);
    setIsStuck(false);
  };

  const handleProgressBarClick = () => {
    // This is the solution!
    audio.play("win");
    setProgress(100);
    setTimeout(onComplete, 500);
  };

  const handleRetryClick = () => {
    audio.play("wrong");
    onFail();
    setProgress(50); // Goes back but not to 0
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-8">
      <p className="text-foreground font-mono text-xl mb-8 text-center">
        Loading next level...
      </p>

      {/* Progress bar - clickable solution */}
      <div
        className="w-full max-w-md h-8 bg-card border border-border relative cursor-pointer"
        onClick={handleProgressBarClick}
      >
        <div
          className={`h-full bg-primary transition-all duration-200 ${isStuck ? "flicker" : ""}`}
          style={{ width: `${progress}%` }}
        />
        <span className="absolute inset-0 flex items-center justify-center font-mono text-sm text-foreground">
          {progress.toFixed(1)}%
        </span>
      </div>

      {/* Status text */}
      <p className="mt-4 text-muted-foreground font-mono text-sm">
        {isStuck ? "Almost there..." : "Please wait..."}
      </p>

      {/* Fake buttons */}
      <div className="flex gap-4 mt-8">
        <button
          onClick={handleCancelClick}
          className="px-6 py-2 font-mono text-sm border border-border hover:border-destructive hover:text-destructive transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleRetryClick}
          className="px-6 py-2 font-mono text-sm border border-border hover:border-accent hover:text-accent transition-colors"
        >
          Retry
        </button>
      </div>

      {/* Hints */}
      {failCount >= 2 && (
        <p className="mt-8 text-muted-foreground font-mono text-sm opacity-50 text-center">
          The progress bar seems... interactive?
        </p>
      )}

      {failCount >= 4 && (
        <p className="mt-2 text-muted-foreground font-mono text-xs opacity-30 text-center">
          Click ON the progress bar itself
        </p>
      )}

      {/* Error popup */}
      {showError && (
        <div className="fixed top-1/4 left-1/2 -translate-x-1/2 bg-destructive text-destructive-foreground px-6 py-4 font-mono text-sm border-2 border-destructive shake">
          {errorMessage}
          <button
            onClick={() => setShowError(false)}
            className="ml-4 underline"
          >
            OK
          </button>
        </div>
      )}

      {/* Fake loading indicator */}
      {isStuck && (
        <div className="mt-4 flex items-center gap-2 text-muted-foreground font-mono text-xs">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          Connecting to server...
        </div>
      )}
    </div>
  );
}
