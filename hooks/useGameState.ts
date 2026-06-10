"use client";

import { useState, useEffect, useCallback } from "react";
import { STORAGE_KEY } from "@/lib/constants";

export interface GameState {
  currentLevel: number;
  unlockedLevels: number[];
  failCounts: Record<number, number>;
  skipsUsed: number;
  totalAttempts: number;
  completedLevels: number[];
  audioEnabled: boolean;
  gameStarted: boolean;
  hintsUsed: number;
  hintsUsedOnLevels: number[];
}

const DEFAULT_STATE: GameState = {
  currentLevel: 1,
  unlockedLevels: [1],
  failCounts: {},
  skipsUsed: 0,
  totalAttempts: 0,
  completedLevels: [],
  audioEnabled: true,
  gameStarted: false,
  hintsUsed: 0,
  hintsUsedOnLevels: [],
};

export function useGameState() {
  const [state, setState] = useState<GameState>(DEFAULT_STATE);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setState({ ...DEFAULT_STATE, ...parsed });
      }
    } catch {
      // Ignore errors, use default state
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage on state change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        // Ignore storage errors
      }
    }
  }, [state, isLoaded]);

  const startGame = useCallback(() => {
    setState((prev) => ({ ...prev, gameStarted: true }));
  }, []);

  const completeLevel = useCallback((level: number) => {
    setState((prev) => {
      const nextLevel = level + 1;
      const newUnlocked = prev.unlockedLevels.includes(nextLevel)
        ? prev.unlockedLevels
        : [...prev.unlockedLevels, nextLevel];
      const newCompleted = prev.completedLevels.includes(level)
        ? prev.completedLevels
        : [...prev.completedLevels, level];
      
      return {
        ...prev,
        currentLevel: nextLevel <= 10 ? nextLevel : 10,
        unlockedLevels: newUnlocked,
        completedLevels: newCompleted,
      };
    });
  }, []);

  const recordFail = useCallback((level: number) => {
    setState((prev) => ({
      ...prev,
      failCounts: {
        ...prev.failCounts,
        [level]: (prev.failCounts[level] || 0) + 1,
      },
      totalAttempts: prev.totalAttempts + 1,
    }));
  }, []);

  const skipLevel = useCallback((level: number) => {
    setState((prev) => {
      const nextLevel = level + 1;
      const newUnlocked = prev.unlockedLevels.includes(nextLevel)
        ? prev.unlockedLevels
        : [...prev.unlockedLevels, nextLevel];
      
      return {
        ...prev,
        currentLevel: nextLevel <= 10 ? nextLevel : 10,
        unlockedLevels: newUnlocked,
        skipsUsed: prev.skipsUsed + 1,
      };
    });
  }, []);

  const setLevel = useCallback((level: number) => {
    setState((prev) => ({
      ...prev,
      currentLevel: level,
    }));
  }, []);

  const toggleAudio = useCallback(() => {
    setState((prev) => ({
      ...prev,
      audioEnabled: !prev.audioEnabled,
    }));
  }, []);

  const resetGame = useCallback(() => {
    setState({ ...DEFAULT_STATE, gameStarted: true });
  }, []);

  const getFailCount = useCallback((level: number) => {
    return state.failCounts[level] || 0;
  }, [state.failCounts]);

  const useHint = useCallback((level: number) => {
    setState((prev) => {
      if (prev.hintsUsedOnLevels.includes(level)) return prev;
      return {
        ...prev,
        hintsUsed: prev.hintsUsed + 1,
        hintsUsedOnLevels: [...prev.hintsUsedOnLevels, level],
      };
    });
  }, []);

  const canUseHint = useCallback((level: number) => {
    return state.hintsUsed < 3 && !state.hintsUsedOnLevels.includes(level);
  }, [state.hintsUsed, state.hintsUsedOnLevels]);

  const hasUsedHintOnLevel = useCallback((level: number) => {
    return state.hintsUsedOnLevels.includes(level);
  }, [state.hintsUsedOnLevels]);

  return {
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
  };
}
