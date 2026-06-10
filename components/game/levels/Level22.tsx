"use client";

import { useState, useEffect } from "react";
import { LevelProps } from "@/lib/types";

export function Level22({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [scramble, setScramble] = useState(true);
  const [input, setInput] = useState("");
  const keyMap: Record<string, string> = {
    a: "z", b: "x", c: "c", d: "v", e: "b", f: "n", g: "m",
    h: "a", i: "s", j: "d", k: "f", l: "g", m: "h", n: "j",
    o: "k", p: "l", q: "q", r: "w", s: "e", t: "r", u: "t",
    v: "y", w: "u", x: "i", y: "o", z: "p",
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const key = e.key.toLowerCase();
    const mapped = keyMap[key] || key;

    if (mapped === "enter" || e.key === "Enter") {
      if (input.toLowerCase() === "success") {
        audio.play("win");
        onComplete();
      } else {
        audio.play("wrong");
        onFail();
        setInput("");
      }
    } else if (key === "backspace" || e.key === "Backspace") {
      setInput((prev) => prev.slice(0, -1));
    } else {
      setInput((prev) => prev + mapped);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative">
      <div className="absolute top-4 left-4 font-mono text-sm text-muted-foreground">
        <p>SCRAMBLED KEYBOARD</p>
        <p>Keys don't work like you think</p>
      </div>

      <div className="flex flex-col items-center gap-8 max-w-md">
        <h1 className="font-mono text-2xl font-bold text-neon-green text-center">
          TYPE THE RIGHT WORD
        </h1>

        <div className="font-mono text-sm text-muted-foreground text-center">
          <p>The keyboard is scrambled!</p>
          <p className="text-neon-pink mt-2">Figure out what to type</p>
        </div>

        <input
          type="text"
          value={input}
          onKeyDown={handleKeyDown}
          className="px-6 py-3 bg-input text-foreground font-mono border-2 border-foreground text-center"
          placeholder="Type here..."
          autoFocus
        />

        <p className="font-mono text-xs text-muted-foreground">
          (Hint: Try HZYYAHH)
        </p>
      </div>
    </div>
  );
}
