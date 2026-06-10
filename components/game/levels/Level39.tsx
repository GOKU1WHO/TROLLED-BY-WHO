"use client";
import { useState } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps { onComplete: () => void; onFail: () => void; failCount: number; audio: ReturnType<typeof useAudio>; }

export function Level39({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [clicked, setClicked] = useState(false);
  const handleClick = () => { if (failCount > 100) { if (!clicked) { onComplete(); audio.play("win"); setClicked(true); } } else { audio.play("wrong"); onFail(); } };
  return <div className="w-full h-full flex items-center justify-center bg-background"><div className="text-center"><div className="text-muted-foreground font-mono mb-4">THE TROLL HAS TROLLED THE TROLLS</div><button onClick={handleClick} className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg">META TROLL</button></div></div>;
}
