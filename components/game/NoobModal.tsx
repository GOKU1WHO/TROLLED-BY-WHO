"use client";

import { useState, useEffect } from "react";
import { NOOB_PHRASES, MOCK_MESSAGES } from "@/lib/constants";
import { X } from "lucide-react";
import type { useAudio } from "@/hooks/useAudio";

interface NoobModalProps {
  onSkip: () => void;
  onClose: () => void;
  audio: ReturnType<typeof useAudio>;
}

export function NoobModal({ onSkip, onClose, audio }: NoobModalProps) {
  const [input, setInput] = useState("");
  const [requiredPhrase, setRequiredPhrase] = useState("");
  const [error, setError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [submitCount, setSubmitCount] = useState(0);
  const [trollCount, setTrollCount] = useState(0);

  // Pick a random phrase on mount
  useEffect(() => {
    const phrase = NOOB_PHRASES[Math.floor(Math.random() * NOOB_PHRASES.length)];
    setRequiredPhrase(phrase);
  }, []);

  const getMockMessage = () => {
    return MOCK_MESSAGES[Math.floor(Math.random() * MOCK_MESSAGES.length)];
  };

  const handleSubmit = () => {
    if (isProcessing) return;

    // Multiple trolling attempts before allowing skip
    if (submitCount < 3) {
      setIsProcessing(true);
      setError("");
      audio.play("click");
      
      const trollMessages = [
        "Processing your shame... please wait",
        "Verifying your failure... 99%",
        "Recording your disgrace... almost there",
        "Analyzing your sadness... complete",
      ];
      
      setTimeout(() => {
        setError(trollMessages[submitCount] || "Still not good enough!");
        setTimeout(() => {
          setError("Nice try. Try again.");
          setIsProcessing(false);
          setSubmitCount(submitCount + 1);
          audio.play("wrong");
        }, 1500);
      }, 1000);
      return;
    }

    // Check if input matches (with extra trolling)
    if (input.toLowerCase() === requiredPhrase.toLowerCase()) {
      setIsProcessing(true);
      setError(getMockMessage());
      audio.playSadTrombone();
      
      setTimeout(() => {
        onSkip();
      }, 1500);
    } else {
      audio.play("wrong");
      setError(`WRONG! You must type EXACTLY: "${requiredPhrase}"`);
      setTrollCount(trollCount + 1);
      
      // EXTREME trolling - change the phrase randomly
      if (Math.random() > 0.5) {
        setTimeout(() => {
          const newPhrase = NOOB_PHRASES[Math.floor(Math.random() * NOOB_PHRASES.length)];
          setRequiredPhrase(newPhrase);
          setError(`Wait, actually type THIS: "${newPhrase}"`);
          setInput(""); // Clear their input!
        }, 2000);
      }
      
      // Ultimate troll - swap upper/lower case
      if (trollCount > 2 && Math.random() > 0.7) {
        setTimeout(() => {
          setError("Oops! Case sensitivity matters. Try again.");
        }, 4000);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="relative w-full max-w-md bg-card border-2 border-destructive p-6 glitch-text">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <h3 className="text-2xl font-mono font-bold text-destructive mb-4 text-center">
          SKIP LEVEL?
        </h3>

        <p className="text-muted-foreground font-mono text-sm mb-6 text-center">
          To skip this level, you must type the following exactly:
        </p>

        {/* Required phrase */}
        <div className="bg-background border border-border p-3 mb-4 text-center">
          <code className="text-foreground font-mono text-lg">
            {requiredPhrase}
          </code>
        </div>

        {/* Input */}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type here..."
          className="w-full bg-background border border-border p-3 font-mono text-foreground mb-4 focus:outline-none focus:border-accent"
          disabled={isProcessing}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSubmit();
          }}
        />

        {/* Error message */}
        {error && (
          <p className="text-destructive font-mono text-sm mb-4 text-center">
            {error}
          </p>
        )}

        {/* Submit button */}
        <button
          onClick={handleSubmit}
          disabled={isProcessing || !input}
          className={`
            w-full py-3 font-mono font-bold uppercase
            border-2 transition-all
            ${isProcessing
              ? "bg-muted text-muted-foreground border-muted cursor-not-allowed"
              : "bg-destructive text-destructive-foreground border-destructive hover:bg-destructive/80"
            }
          `}
        >
          {isProcessing ? "PROCESSING..." : "SUBMIT MY SHAME"}
        </button>

        {/* Shame counter hint */}
        <p className="text-muted-foreground font-mono text-xs mt-4 text-center opacity-50">
          Your shame will be recorded for eternity
        </p>
      </div>
    </div>
  );
}
