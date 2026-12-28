import { useSyncExternalStore } from "react";
import { isAudioPlaying, subscribeAudio } from "@/lib/audio";

export function useAudioPlaying(): boolean {
  return useSyncExternalStore(subscribeAudio, isAudioPlaying, () => false);
}
