"use client";
import { useState } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps { onComplete: () => void; onFail: () => void; failCount: number; audio: ReturnType<typeof useAudio>; }

export function Level32({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [clicked, setClicked] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const handleClick = () => { setPos({ x: Math.random() * 80, y: Math.random() * 80 }); if (Math.random() > 0.8 && !clicked) { onComplete(); audio.play("win"); setClicked(true); } else { audio.play("wrong"); } };
  return <div className="w-full h-full flex items-center justify-center bg-background"><button onClick={handleClick} className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg" style={{ position: "fixed", left: pos.x + "%", top: pos.y + "%" }}>PORTAL</button></div>;
}
