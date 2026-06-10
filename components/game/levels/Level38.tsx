"use client";
import { useState } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps { onComplete: () => void; onFail: () => void; failCount: number; audio: ReturnType<typeof useAudio>; }

export function Level38({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [clicked, setClicked] = useState(false);
  const [glitch, setGlitch] = useState(0);
  const handleClick = () => { setGlitch(glitch + 1); if (!clicked && glitch > 5) { onComplete(); audio.play("win"); setClicked(true); } else { audio.play("wrong"); } };
  return <div className="w-full h-full flex items-center justify-center bg-background" style={{ transform: `translateX(${glitch * 2}px)` }}><button onClick={handleClick} className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg">GLITCH</button></div>;
}
