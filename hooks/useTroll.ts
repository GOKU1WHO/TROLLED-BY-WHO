"use client";

import { useState, useCallback } from "react";
import { FAIL_MESSAGES, ENCOURAGEMENT_MESSAGES } from "@/lib/constants";

export function useTroll() {
  const [showFakeWin, setShowFakeWin] = useState(false);

  const getRandomMessage = useCallback((messages: readonly string[]) => {
    return messages[Math.floor(Math.random() * messages.length)];
  }, []);

  const getFailMessage = useCallback(() => {
    return getRandomMessage(FAIL_MESSAGES);
  }, [getRandomMessage]);

  const getEncouragement = useCallback(() => {
    return getRandomMessage(ENCOURAGEMENT_MESSAGES);
  }, [getRandomMessage]);

  const triggerFakeWin = useCallback((duration: number = 2000) => {
    setShowFakeWin(true);
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setShowFakeWin(false);
        resolve();
      }, duration);
    });
  }, []);

  const randomDelay = useCallback((min: number, max: number) => {
    return new Promise<void>((resolve) => {
      setTimeout(resolve, Math.random() * (max - min) + min);
    });
  }, []);

  const shakeElement = useCallback((element: HTMLElement, intensity: number = 5) => {
    const originalTransform = element.style.transform;
    let shakeCount = 0;
    const maxShakes = 10;

    const shake = () => {
      if (shakeCount >= maxShakes) {
        element.style.transform = originalTransform;
        return;
      }
      const x = (Math.random() - 0.5) * intensity * 2;
      const y = (Math.random() - 0.5) * intensity * 2;
      element.style.transform = `translate(${x}px, ${y}px)`;
      shakeCount++;
      requestAnimationFrame(shake);
    };

    requestAnimationFrame(shake);
  }, []);

  return {
    showFakeWin,
    setShowFakeWin,
    getFailMessage,
    getEncouragement,
    triggerFakeWin,
    randomDelay,
    shakeElement,
  };
}
