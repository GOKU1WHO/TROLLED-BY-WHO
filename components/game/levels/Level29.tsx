"use client";
import { useState } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps { onComplete: () => void; onFail: () => void; failCount: number; audio: ReturnType<typeof useAudio>; }

export function Level29({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [clicked, setClicked] = useState(false);
  const handleClick = () => { if (!clicked) { onComplete(); audio.play("win"); setClicked(true); } };
  return <div className="w-full h-full flex items-center justify-center bg-background"><div className="flex gap-4"><button onClick={handleClick} className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg">BUTTON</button><button onClick={handleClick} className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg opacity-50">BUTTON</button></div></div>;
}
