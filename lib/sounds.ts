// Sound effect URLs - using data URIs for simple sounds
// These are generated at runtime using Web Audio API

export type SoundType = 
  | "click"
  | "wrong"
  | "win"
  | "fakeWin"
  | "sadTrombone"
  | "glitch"
  | "hover"
  | "laugh"
  | "ding"
  | "buzz"
  | "whoosh";

// Sound configurations for Web Audio API synthesis
export const SOUND_CONFIGS: Record<SoundType, {
  type: OscillatorType;
  frequency: number;
  duration: number;
  gain: number;
  ramp?: "up" | "down";
}> = {
  click: { type: "sine", frequency: 800, duration: 0.05, gain: 0.3 },
  wrong: { type: "sawtooth", frequency: 150, duration: 0.3, gain: 0.4, ramp: "down" },
  win: { type: "sine", frequency: 523, duration: 0.5, gain: 0.3, ramp: "up" },
  fakeWin: { type: "sine", frequency: 784, duration: 0.3, gain: 0.4 },
  sadTrombone: { type: "sawtooth", frequency: 200, duration: 0.8, gain: 0.3, ramp: "down" },
  glitch: { type: "square", frequency: 100, duration: 0.1, gain: 0.2 },
  hover: { type: "sine", frequency: 600, duration: 0.02, gain: 0.1 },
  laugh: { type: "triangle", frequency: 400, duration: 0.4, gain: 0.3 },
  ding: { type: "sine", frequency: 1200, duration: 0.2, gain: 0.3 },
  buzz: { type: "sawtooth", frequency: 80, duration: 0.5, gain: 0.3 },
  whoosh: { type: "sine", frequency: 300, duration: 0.2, gain: 0.2, ramp: "up" },
};
