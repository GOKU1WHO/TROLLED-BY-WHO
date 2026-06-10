"use client";
import { useState } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps { onComplete: () => void; onFail: () => void; failCount: number; audio: ReturnType<typeof useAudio>; }

export function Level33({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [clicked, setClicked] = useState(false);
  const [clickResult, setClickResult] = useState<"right" | "wrong" | "nothing" | null>(null);
  const handleClick = () => { if (clicked) return; const random = Math.random(); if (random > 0.66) { setClickResult("right"); audio.play("win"); onComplete(); setClicked(true); } else if (random > 0.33) { setClickResult("wrong"); audio.play("wrong"); onFail(); } else { setClickResult("nothing"); } };
  return <div className="w-full h-full flex items-center justify-center bg-background"><div className="flex flex-col items-center gap-8"><div className="text-muted-foreground font-mono text-sm text-center">Your clicks are CONFUSED!</div><button onClick={handleClick} className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg hover:scale-110 transition-transform">CONFUSED BUTTON</button>{clickResult && <div className={`text-sm font-mono ${clickResult === "right" ? "text-primary" : clickResult === "wrong" ? "text-destructive" : "text-muted-foreground"}`}>{clickResult === "right" && "✓ It worked!"}{clickResult === "wrong" && "✗ Wrong outcome!"}{clickResult === "nothing" && "??? Nothing happened"}</div>}</div></div>;
}
