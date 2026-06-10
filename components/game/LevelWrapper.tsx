"use client";

import { useState } from "react";
import { LEVELS, FAILS_BEFORE_SKIP, ANSWER_REVEAL_THRESHOLD, ANSWER_REVEALED_MESSAGES, EXTREME_TROLL_ANSWERS } from "@/lib/constants";
import { NoobModal } from "./NoobModal";
import { HintDisplay } from "./HintDisplay";
import { TauntBubble } from "./TauntBubble";
import { useTaunts } from "@/hooks/useHints";
import { Menu } from "lucide-react";
import type { useAudio } from "@/hooks/useAudio";

// Level imports
import { Level1 } from "./levels/Level1";
import { Level2 } from "./levels/Level2";
import { Level3 } from "./levels/Level3";
import { Level4 } from "./levels/Level4";
import { Level5 } from "./levels/Level5";
import { Level6 } from "./levels/Level6";
import { Level7 } from "./levels/Level7";
import { Level8 } from "./levels/Level8";
import { Level9 } from "./levels/Level9";
import { Level10 } from "./levels/Level10";
import { Level11 } from "./levels/Level11";
import { Level12 } from "./levels/Level12";
import { Level13 } from "./levels/Level13";
import { Level14 } from "./levels/Level14";
import { Level15 } from "./levels/Level15";
import { Level16 } from "./levels/Level16";
import { Level17 } from "./levels/Level17";
import { Level18 } from "./levels/Level18";
import { Level19 } from "./levels/Level19";
import { Level20 } from "./levels/Level20";
import { Level21 } from "./levels/Level21";
import { Level22 } from "./levels/Level22";
import { Level23 } from "./levels/Level23";
import { Level24 } from "./levels/Level24";
import { Level25 } from "./levels/Level25";
import { Level26 } from "./levels/Level26";
import { Level27 } from "./levels/Level27";
import { Level28 } from "./levels/Level28";
import { Level29 } from "./levels/Level29";
import { Level30 } from "./levels/Level30";
import { Level31 } from "./levels/Level31";
import { Level32 } from "./levels/Level32";
import { Level33 } from "./levels/Level33";
import { Level34 } from "./levels/Level34";
import { Level35 } from "./levels/Level35";
import { Level36 } from "./levels/Level36";
import { Level37 } from "./levels/Level37";
import { Level38 } from "./levels/Level38";
import { Level39 } from "./levels/Level39";
import { Level40 } from "./levels/Level40";

interface LevelWrapperProps {
  level: number;
  failCount: number;
  hintsUsed: number;
  hasUsedHintOnLevel: boolean;
  canUseHint: boolean;
  onUseHint: () => void;
  onComplete: () => void;
  onFail: () => void;
  onSkip: () => void;
  onShowLevelSelect: () => void;
  audio: ReturnType<typeof useAudio>;
}

const LEVEL_COMPONENTS: Record<number, React.ComponentType<{
  onComplete: () => void;
  onFail: () => void;
  failCount: number;
  audio: ReturnType<typeof useAudio>;
}>> = {
  1: Level1,
  2: Level2,
  3: Level3,
  4: Level4,
  5: Level5,
  6: Level6,
  7: Level7,
  8: Level8,
  9: Level9,
  10: Level10,
  11: Level11,
  12: Level12,
  13: Level13,
  14: Level14,
  15: Level15,
  16: Level16,
  17: Level17,
  18: Level18,
  19: Level19,
  20: Level20,
  21: Level21,
  22: Level22,
  23: Level23,
  24: Level24,
  25: Level25,
  26: Level26,
  27: Level27,
  28: Level28,
  29: Level29,
  30: Level30,
  31: Level31,
  32: Level32,
  33: Level33,
  34: Level34,
  35: Level35,
  36: Level36,
  37: Level37,
  38: Level38,
  39: Level39,
  40: Level40,
};

export function LevelWrapper({
  level,
  failCount,
  hintsUsed,
  hasUsedHintOnLevel,
  canUseHint,
  onUseHint,
  onComplete,
  onFail,
  onSkip,
  onShowLevelSelect,
  audio,
}: LevelWrapperProps) {
  const [showNoobModal, setShowNoobModal] = useState(false);

  const levelInfo = LEVELS.find((l) => l.id === level);
  const LevelComponent = LEVEL_COMPONENTS[level];
  const canSkip = failCount >= FAILS_BEFORE_SKIP;

  // Taunt system
  const { currentTaunt } = useTaunts({
    level,
    isPlaying: true,
  });

  if (!LevelComponent || !levelInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-foreground font-mono">Level not found!</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Taunt bubble */}
      <TauntBubble message={currentTaunt} />

      {/* Level header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-4">
          <button
            onClick={onShowLevelSelect}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Level select"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h2 className="font-mono font-bold text-foreground">
              LEVEL {level}: {levelInfo.name}
            </h2>
            <p className="text-sm text-muted-foreground font-mono">
              {levelInfo.description}
            </p>
          </div>
        </div>

        {/* I AM A NOOB skip button - ALWAYS visible after enough fails */}
        {canSkip && (
          <button
            onClick={() => setShowNoobModal(true)}
            className="px-6 py-3 text-sm font-mono font-bold text-white bg-destructive border-3 border-destructive hover:bg-red-700 transition-all animate-pulse shadow-lg"
            style={{
              boxShadow: "0 0 20px rgba(255, 0, 0, 0.8), 0 0 40px rgba(255, 0, 0, 0.4)",
            }}
          >
            I AM A NOOB
          </button>
        )}
      </div>

      {/* Level content */}
      <div className="flex-1 relative">
        <LevelComponent
          onComplete={onComplete}
          onFail={onFail}
          failCount={failCount}
          audio={audio}
        />
      </div>

      {/* Hint display - side panel */}
      <HintDisplay
        level={level}
        hintsUsed={hintsUsed}
        hasUsedHintOnLevel={hasUsedHintOnLevel}
        canUseHint={canUseHint}
        onUseHint={onUseHint}
      />

      {/* Fail counter */}
      {failCount > 0 && (
        <div className="fixed bottom-4 left-4 font-mono text-sm">
          <span className="text-destructive">FAILS: {failCount}</span>
          {!canSkip && (
            <span className="text-muted-foreground ml-2">
              ({FAILS_BEFORE_SKIP - failCount} more to skip)
            </span>
          )}
        </div>
      )}

      {/* ANSWER REVEALED - after 50 tries */}
      {failCount >= ANSWER_REVEAL_THRESHOLD && (
        <div className="fixed bottom-32 left-4 z-40 font-mono text-xs max-w-xs">
          <div
            className="p-4 rounded-lg border-2 border-accent bg-card"
            style={{
              boxShadow: "0 0 20px rgba(255, 0, 255, 0.4), inset 0 0 15px rgba(255, 0, 255, 0.1)",
            }}
          >
            <p className="text-accent text-xs font-bold mb-2">
              {ANSWER_REVEALED_MESSAGES[Math.floor(Math.random() * ANSWER_REVEALED_MESSAGES.length)]}
            </p>
            <p className="text-foreground bg-background/50 p-2 rounded border-l-2 border-accent">
              {EXTREME_TROLL_ANSWERS[level] || "Just... try something different?"}
            </p>
            <p className="text-muted-foreground text-xs mt-2 opacity-70">
              (You earned this mercy at fail #{failCount})
            </p>
          </div>
        </div>
      )}

      {/* Noob modal */}
      {showNoobModal && (
        <NoobModal
          onSkip={() => {
            setShowNoobModal(false);
            onSkip();
          }}
          onClose={() => setShowNoobModal(false)}
          audio={audio}
        />
      )}
    </div>
  );
}
