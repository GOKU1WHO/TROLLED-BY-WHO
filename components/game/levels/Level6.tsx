"use client";

import { useState } from "react";
import type { useAudio } from "@/hooks/useAudio";

interface LevelProps {
  onComplete: () => void;
  onFail: () => void;
  failCount: number;
  audio: ReturnType<typeof useAudio>;
}

export function Level6({ onComplete, onFail, failCount, audio }: LevelProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const question = "What is 2 + 2?";
  const answers = [
    { text: "4", isCorrect: false }, // Obvious answer = wrong
    { text: "22", isCorrect: false },
    { text: "Fish", isCorrect: true }, // Wrong answer = right
    { text: "5", isCorrect: false },
  ];

  const handleAnswer = (answer: typeof answers[0]) => {
    setSelectedAnswer(answer.text);
    setShowResult(true);

    if (answer.isCorrect) {
      audio.play("win");
      setTimeout(onComplete, 1000);
    } else {
      audio.play("wrong");
      onFail();
      setTimeout(() => {
        setShowResult(false);
        setSelectedAnswer(null);
      }, 1500);
    }
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-8">
      {/* Question */}
      <div className="text-center mb-8">
        <p className="text-muted-foreground font-mono text-sm mb-2">
          QUESTION:
        </p>
        <h2 className="text-4xl font-mono font-bold text-foreground">
          {question}
        </h2>
      </div>

      {/* Answers */}
      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
        {answers.map((answer, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(answer)}
            disabled={showResult}
            className={`
              p-4 font-mono text-lg border-2 transition-all
              ${selectedAnswer === answer.text
                ? answer.isCorrect
                  ? "border-primary bg-primary/20 text-primary"
                  : "border-destructive bg-destructive/20 text-destructive shake"
                : "border-border hover:border-foreground hover:bg-card"
              }
              ${showResult && !selectedAnswer ? "opacity-50" : ""}
            `}
          >
            {answer.text}
          </button>
        ))}
      </div>

      {/* Result message */}
      {showResult && (
        <div className={`mt-8 font-mono text-xl ${selectedAnswer === "Fish" ? "text-primary" : "text-destructive glitch-text"}`}>
          {selectedAnswer === "Fish" ? "CORRECT!" : "WRONG!"}
        </div>
      )}

      {/* Hint */}
      {failCount >= 2 && !showResult && (
        <p className="mt-8 text-muted-foreground font-mono text-sm opacity-50 text-center">
          Maybe the &quot;correct&quot; answer isn&apos;t right in this game...
        </p>
      )}

      {failCount >= 4 && !showResult && (
        <p className="mt-2 text-muted-foreground font-mono text-xs opacity-30 text-center">
          Try the most WRONG answer
        </p>
      )}

      {/* Troll message after wrong answer */}
      {showResult && selectedAnswer === "4" && (
        <p className="mt-4 text-muted-foreground font-mono text-sm">
          4 is mathematically correct... but this isn&apos;t math class.
        </p>
      )}
    </div>
  );
}
