"use client";

import { useState } from "react";
import { LevelProps } from "@/lib/types";

export function Level24({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [stage, setStage] = useState<"crash" | "recovery">("crash");
  const [input, setInput] = useState("");

  const handleRestart = () => {
    setStage("recovery");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = () => {
    if (input.toLowerCase() === "system recovered") {
      audio.play("win");
      onComplete();
    } else {
      audio.play("wrong");
      onFail();
      setInput("");
    }
  };

  if (stage === "crash") {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#0078d7] relative overflow-hidden">
        {/* Scanlines */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.1), rgba(0,0,0,0.1) 1px, transparent 1px, transparent 2px)",
            animation: "scanlines 0.1s linear infinite",
          }}
        />

        <div className="text-white font-mono text-center max-w-lg px-8 relative z-10">
          <h1 className="text-2xl font-bold mb-6">A problem has been detected</h1>

          <div className="bg-black bg-opacity-50 p-6 mb-6 text-left text-sm space-y-2">
            <p>DRIVER_IRQL_NOT_LESS_OR_EQUAL</p>
            <p>If this is the first time you've seen this Stop error screen,</p>
            <p>restart your computer. If this screen appears again, follow</p>
            <p>these steps:</p>
            <p className="mt-4">Check to make sure any new hardware or software is properly</p>
            <p>installed. If this is a new installation, ask your hardware or</p>
            <p>software manufacturer for any Windows update you might need.</p>
          </div>

          <p className="mb-6">Press any key to continue...</p>

          <button
            onClick={handleRestart}
            className="px-8 py-3 bg-white text-black font-mono font-bold hover:bg-gray-200 transition"
          >
            RESTART
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-black relative">
      <div className="text-green-400 font-mono text-center max-w-lg px-8">
        <h1 className="text-xl font-bold mb-6">System Recovery Console</h1>

        <div className="bg-black border-2 border-green-400 p-6 mb-6 text-left text-sm space-y-2 h-48 overflow-y-auto">
          <p>Initializing recovery...</p>
          <p>Scanning system files...</p>
          <p>Loading drivers...</p>
          <p className="animate-pulse">Waiting for user input...</p>
        </div>

        <div className="mb-6">
          <p className="mb-3">Enter recovery command:</p>
          <input
            type="text"
            value={input}
            onChange={handleInputChange}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            className="w-full px-4 py-2 bg-black text-green-400 font-mono border-2 border-green-400 focus:outline-none"
            placeholder="C:> _"
            autoFocus
          />
        </div>

        <button
          onClick={handleSubmit}
          className="px-8 py-3 bg-green-400 text-black font-mono font-bold hover:bg-green-300 transition"
        >
          EXECUTE
        </button>

        <p className="text-green-400 text-xs mt-6 opacity-70">
          (Hint: Type the magic words...)
        </p>
      </div>
    </div>
  );
}
