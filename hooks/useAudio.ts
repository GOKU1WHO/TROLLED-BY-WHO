"use client";

import { useCallback, useRef, useEffect } from "react";
import { SOUND_CONFIGS, type SoundType } from "@/lib/sounds";

export function useAudio(enabled: boolean = true) {
  const audioContextRef = useRef<AudioContext | null>(null);

  // Initialize audio context on first user interaction
  const initAudio = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    if (audioContextRef.current.state === "suspended") {
      audioContextRef.current.resume();
    }
  }, []);

  // Play a synthesized sound
  const play = useCallback((soundType: SoundType) => {
    if (!enabled) return;
    
    initAudio();
    const ctx = audioContextRef.current;
    if (!ctx) return;

    const config = SOUND_CONFIGS[soundType];
    if (!config) return;

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = config.type;
    oscillator.frequency.setValueAtTime(config.frequency, ctx.currentTime);
    
    gainNode.gain.setValueAtTime(config.gain, ctx.currentTime);
    
    if (config.ramp === "down") {
      oscillator.frequency.exponentialRampToValueAtTime(
        config.frequency * 0.5,
        ctx.currentTime + config.duration
      );
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + config.duration);
    } else if (config.ramp === "up") {
      oscillator.frequency.exponentialRampToValueAtTime(
        config.frequency * 2,
        ctx.currentTime + config.duration
      );
    }

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + config.duration);
  }, [enabled, initAudio]);

  // Play sad trombone (descending notes)
  const playSadTrombone = useCallback(() => {
    if (!enabled) return;
    
    initAudio();
    const ctx = audioContextRef.current;
    if (!ctx) return;

    const notes = [349, 330, 311, 294]; // F4, E4, Eb4, D4
    const duration = 0.3;

    notes.forEach((freq, i) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.type = "sawtooth";
      oscillator.frequency.setValueAtTime(freq, ctx.currentTime + i * duration);
      
      gainNode.gain.setValueAtTime(0.3, ctx.currentTime + i * duration);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + (i + 1) * duration);

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.start(ctx.currentTime + i * duration);
      oscillator.stop(ctx.currentTime + (i + 1) * duration);
    });
  }, [enabled, initAudio]);

  // Play fake victory fanfare
  const playFakeVictory = useCallback(() => {
    if (!enabled) return;
    
    initAudio();
    const ctx = audioContextRef.current;
    if (!ctx) return;

    const notes = [523, 659, 784, 1047]; // C5, E5, G5, C6
    const duration = 0.15;

    notes.forEach((freq, i) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(freq, ctx.currentTime + i * duration);
      
      gainNode.gain.setValueAtTime(0.3, ctx.currentTime + i * duration);
      gainNode.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + (i + 1) * duration);

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.start(ctx.currentTime + i * duration);
      oscillator.stop(ctx.currentTime + (i + 1) * duration);
    });
  }, [enabled, initAudio]);

  // Play glitch noise
  const playGlitch = useCallback(() => {
    if (!enabled) return;
    
    initAudio();
    const ctx = audioContextRef.current;
    if (!ctx) return;

    const bufferSize = ctx.sampleRate * 0.1;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const source = ctx.createBufferSource();
    const gainNode = ctx.createGain();
    
    source.buffer = buffer;
    gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

    source.connect(gainNode);
    gainNode.connect(ctx.destination);
    source.start();
  }, [enabled, initAudio]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  return {
    play,
    playSadTrombone,
    playFakeVictory,
    playGlitch,
    initAudio,
  };
}
