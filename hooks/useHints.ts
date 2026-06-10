"use client";

import { useState, useEffect, useRef } from "react";
import { TAUNT_MESSAGES, HINT_DELAYS } from "@/lib/constants";

interface UseTauntsOptions {
  level: number;
  isPlaying: boolean;
}

export function useTaunts({ level, isPlaying }: UseTauntsOptions) {
  const [currentTaunt, setCurrentTaunt] = useState<string | null>(null);
  
  const tauntTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const tauntIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const usedTauntsRef = useRef<Set<number>>(new Set());

  // Reset on level change
  useEffect(() => {
    setCurrentTaunt(null);
    usedTauntsRef.current.clear();
    
    if (tauntTimeoutRef.current) {
      clearTimeout(tauntTimeoutRef.current);
    }
    if (tauntIntervalRef.current) {
      clearInterval(tauntIntervalRef.current);
    }
  }, [level]);

  // Taunt system - shows random taunts while player is stuck
  useEffect(() => {
    if (!isPlaying) return;

    const showRandomTaunt = () => {
      // Get unused taunts
      const availableIndices = TAUNT_MESSAGES.map((_, i) => i).filter(
        (i) => !usedTauntsRef.current.has(i)
      );
      
      if (availableIndices.length === 0) {
        usedTauntsRef.current.clear();
      }
      
      const randomIndex = availableIndices.length > 0
        ? availableIndices[Math.floor(Math.random() * availableIndices.length)]
        : Math.floor(Math.random() * TAUNT_MESSAGES.length);
      
      usedTauntsRef.current.add(randomIndex);
      setCurrentTaunt(TAUNT_MESSAGES[randomIndex]);
      
      // Clear taunt after 4 seconds
      setTimeout(() => setCurrentTaunt(null), 4000);
    };

    // First taunt after initial delay
    tauntTimeoutRef.current = setTimeout(() => {
      showRandomTaunt();
      
      // Then show taunts at intervals
      tauntIntervalRef.current = setInterval(() => {
        if (Math.random() > 0.3) {
          showRandomTaunt();
        }
      }, HINT_DELAYS.tauntInterval);
    }, HINT_DELAYS.tauntStart);

    return () => {
      if (tauntTimeoutRef.current) {
        clearTimeout(tauntTimeoutRef.current);
      }
      if (tauntIntervalRef.current) {
        clearInterval(tauntIntervalRef.current);
      }
    };
  }, [level, isPlaying]);

  return { currentTaunt };
}
