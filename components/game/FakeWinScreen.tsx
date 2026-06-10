"use client";

import { useEffect } from "react";
import { FAKE_WIN_MESSAGES } from "@/lib/constants";

interface FakeWinScreenProps {
  onDismiss?: () => void;
  duration?: number;
  message?: string;
}

export function FakeWinScreen({
  onDismiss,
  duration = 2000,
  message,
}: FakeWinScreenProps) {
  const displayMessage = message || FAKE_WIN_MESSAGES[Math.floor(Math.random() * FAKE_WIN_MESSAGES.length)];

  useEffect(() => {
    if (onDismiss && duration > 0) {
      const timer = setTimeout(onDismiss, duration);
      return () => clearTimeout(timer);
    }
  }, [onDismiss, duration]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#ffd700] text-black animate-pulse">
      <div className="text-6xl md:text-8xl font-bold mb-4 text-center rgb-split">
        {displayMessage}
      </div>
      <div className="text-2xl animate-bounce">
        You did it!
      </div>
      
      {/* Confetti-like elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-4 h-4 animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: ["#ff0000", "#00ff00", "#0000ff", "#ff00ff", "#00ffff"][i % 5],
              animationDelay: `${Math.random() * 0.5}s`,
              animationDuration: `${0.5 + Math.random() * 0.5}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
