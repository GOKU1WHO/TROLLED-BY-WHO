"use client";
import { useState } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps { onComplete: () => void; onFail: () => void; failCount: number; audio: ReturnType<typeof useAudio>; }

export function Level36({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [clicked, setClicked] = useState(false);
  const handleClick = () => { if (!clicked) { onComplete(); audio.play("win"); setClicked(true); } };
  return <div className="w-full h-full flex items-center justify-center bg-background"><button onClick={handleClick} className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg opacity-0 cursor-pointer">PHANTOM</button></div>;
}
