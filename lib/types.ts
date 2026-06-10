import type { useAudio } from "@/hooks/useAudio";

export interface LevelProps {
  onComplete: () => void;
  onFail: () => void;
  failCount: number;
  audio: ReturnType<typeof useAudio>;
}
