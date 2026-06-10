"use client";

import { useGameState } from "@/hooks/useGameState";
import { useAudio } from "@/hooks/useAudio";
import { StartScreen } from "./StartScreen";
import { LevelSelect } from "./LevelSelect";
import { LevelWrapper } from "./LevelWrapper";
import { WinScreen } from "./WinScreen";
import { Volume2, VolumeX } from "lucide-react";
import { useState } from "react";

export function GameContainer() {
  const {
    state,
    isLoaded,
    startGame,
    completeLevel,
    recordFail,
    skipLevel,
    setLevel,
    toggleAudio,
    resetGame,
    getFailCount,
    useHint,
    canUseHint,
    hasUsedHintOnLevel,
  } = useGameState();

  const audio = useAudio(state.audioEnabled);
  const [showLevelSelect, setShowLevelSelect] = useState(false);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-foreground font-mono text-2xl glitch-text">
          LOADING...
        </div>
      </div>
    );
  }

  // Game completed - all levels done
  const allCompleted = state.completedLevels.length >= 40;

  return (
    <div className="min-h-screen bg-background relative overflow-hidden noise-overlay">
      {/* Audio toggle */}
      <button
        onClick={() => {
          audio.initAudio();
          toggleAudio();
        }}
        className="fixed top-4 right-4 z-50 p-2 text-foreground hover:text-accent transition-colors"
        aria-label={state.audioEnabled ? "Mute audio" : "Enable audio"}
      >
        {state.audioEnabled ? (
          <Volume2 className="w-6 h-6" />
        ) : (
          <VolumeX className="w-6 h-6" />
        )}
      </button>

      {/* Stats display */}
      {state.gameStarted && (
        <div className="fixed top-4 left-4 z-50 font-mono text-xs text-muted-foreground space-y-1">
          <div>FAILS: {state.totalAttempts}</div>
          <div>SKIPS: {state.skipsUsed}</div>
          <div>HINTS: {state.hintsUsed}/3</div>
          <div>LEVEL: {state.currentLevel}/40</div>
        </div>
      )}

      {/* Main content */}
      {!state.gameStarted ? (
        <StartScreen onStart={startGame} audio={audio} />
      ) : allCompleted ? (
        <WinScreen
          state={state}
          onPlayAgain={resetGame}
          audio={audio}
        />
      ) : showLevelSelect ? (
        <LevelSelect
          state={state}
          onSelectLevel={(level) => {
            setLevel(level);
            setShowLevelSelect(false);
            audio.play("click");
          }}
          onBack={() => setShowLevelSelect(false)}
        />
      ) : (
        <LevelWrapper
          level={state.currentLevel}
          failCount={getFailCount(state.currentLevel)}
          hintsUsed={state.hintsUsed}
          hasUsedHintOnLevel={hasUsedHintOnLevel(state.currentLevel)}
          canUseHint={canUseHint(state.currentLevel)}
          onUseHint={() => useHint(state.currentLevel)}
          onComplete={() => {
            audio.play("win");
            completeLevel(state.currentLevel);
          }}
          onFail={() => {
            audio.play("wrong");
            recordFail(state.currentLevel);
          }}
          onSkip={() => {
            audio.playSadTrombone();
            skipLevel(state.currentLevel);
          }}
          onShowLevelSelect={() => setShowLevelSelect(true)}
          audio={audio}
        />
      )}

      {/* Scanlines overlay */}
      <div className="scanlines pointer-events-none fixed inset-0 z-[100]" />
    </div>
  );
}
