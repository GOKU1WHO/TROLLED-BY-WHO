"use client";
import { useState } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps { onComplete: () => void; onFail: () => void; failCount: number; audio: ReturnType<typeof useAudio>; }

export function Level40({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [phase, setPhase] = useState(0);
  const [clicks, setClicks] = useState(0);
  const handleClick = () => { const newClicks = clicks + 1; setClicks(newClicks); if (newClicks === 1) { onFail(); audio.play("wrong"); setPhase(1); } else if (newClicks === 2) { onFail(); audio.play("wrong"); setPhase(2); } else if (newClicks === 3) { onComplete(); audio.play("win"); setPhase(3); } };
  const phases = ["Click to complete", "Just kidding. Try again.", "NO STOP. You're winning?", "YOU WON THE ULTIMATE TROLL!"];
  return <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-background via-background to-accent/5 gap-8"><div className="text-muted-foreground font-mono text-sm text-center max-w-md">{phases[Math.min(phase, phases.length - 1)]}</div><button onClick={handleClick} className="px-8 py-4 bg-primary text-primary-foreground font-bold text-lg rounded-lg hover:scale-110 transition-transform animate-pulse">THE FINAL TROLL</button><div className="text-xs text-muted-foreground font-mono">Clicks: {clicks}</div></div>;
}
