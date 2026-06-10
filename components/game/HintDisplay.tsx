"use client";

import { useState } from "react";
import { Lightbulb, ChevronLeft, ChevronRight } from "lucide-react";
import { LEVEL_HINTS, TOTAL_HINTS_ALLOWED } from "@/lib/constants";

interface HintDisplayProps {
  level: number;
  hintsUsed: number;
  hasUsedHintOnLevel: boolean;
  canUseHint: boolean;
  onUseHint: () => void;
}

export function HintDisplay({
  level,
  hintsUsed,
  hasUsedHintOnLevel,
  canUseHint,
  onUseHint,
}: HintDisplayProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const hint = LEVEL_HINTS[level];
  const hintsRemaining = TOTAL_HINTS_ALLOWED - hintsUsed;

  const handleUseHint = () => {
    if (canUseHint && !hasUsedHintOnLevel) {
      onUseHint();
      setShowConfirm(false);
    }
  };

  return (
    <>
      {/* Side hint button - always visible */}
      <div
        className={`fixed right-0 top-1/2 -translate-y-1/2 z-50 transition-all duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-[calc(100%-48px)]"
        }`}
      >
        <div className="flex items-stretch">
          {/* Toggle tab */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex flex-col items-center justify-center w-12 py-4 bg-card border-2 border-r-0 border-[#ffff00] rounded-l-lg hover:bg-[#ffff00]/10 transition-colors"
          >
            <Lightbulb className="w-5 h-5 text-[#ffff00] mb-1" />
            <span className="font-mono text-xs font-bold text-[#ffff00]">
              {hintsRemaining}
            </span>
            {isOpen ? (
              <ChevronRight className="w-4 h-4 text-[#ffff00] mt-1" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-[#ffff00] mt-1" />
            )}
          </button>

          {/* Hint panel */}
          <div className="w-64 bg-card border-2 border-[#ffff00] rounded-l-lg p-4">
            <h3 className="font-mono text-sm font-bold text-[#ffff00] mb-3 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              HINT SYSTEM
            </h3>

            <div className="font-mono text-xs text-muted-foreground mb-4">
              <span className="text-[#ffff00]">{hintsRemaining}</span> / {TOTAL_HINTS_ALLOWED} hints remaining
            </div>

            {/* Already used hint on this level - show hint */}
            {hasUsedHintOnLevel ? (
              <div className="bg-background/50 border border-[#ff00ff] rounded p-3">
                <p className="font-mono text-sm text-[#ff00ff]">{hint}</p>
              </div>
            ) : canUseHint ? (
              // Can use hint - show button or confirm
              <>
                {!showConfirm ? (
                  <button
                    onClick={() => setShowConfirm(true)}
                    className="w-full py-3 bg-[#ffff00] text-black font-mono text-sm font-bold rounded hover:bg-[#ffff00]/80 transition-colors"
                  >
                    USE HINT FOR THIS LEVEL
                  </button>
                ) : (
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-destructive text-center">
                      Are you sure? You only have {hintsRemaining} hints!
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setShowConfirm(false)}
                        className="flex-1 py-2 border border-muted-foreground text-muted-foreground font-mono text-xs rounded hover:bg-muted/30 transition-colors"
                      >
                        CANCEL
                      </button>
                      <button
                        onClick={handleUseHint}
                        className="flex-1 py-2 bg-[#ffff00] text-black font-mono text-xs font-bold rounded hover:bg-[#ffff00]/80 transition-colors"
                      >
                        YES, USE IT
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              // No hints left
              <div className="bg-destructive/10 border border-destructive/50 rounded p-3 text-center">
                <p className="font-mono text-xs text-destructive">
                  NO HINTS REMAINING
                </p>
                <p className="font-mono text-xs text-muted-foreground mt-1">
                  You used all 3 hints!
                </p>
              </div>
            )}

            {/* Hint history indicator */}
            <div className="mt-4 flex justify-center gap-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full border ${
                    i <= hintsUsed
                      ? "bg-[#ff00ff] border-[#ff00ff]"
                      : "bg-transparent border-muted-foreground"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
