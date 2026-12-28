import { useSyncExternalStore } from "react";

let supported: boolean | undefined;

function detect(): boolean {
  if (supported === undefined) {
    try {
      const context = document.createElement("canvas").getContext("webgl2");
      supported = context !== null;
      context?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      supported = false;
    }
  }
  return supported;
}

const subscribe = () => () => {};

/** null khi chưa biết (server, lúc hydrate), sau đó là true hoặc false. */
export function useWebGL(): boolean | null {
  return useSyncExternalStore<boolean | null>(subscribe, detect, () => null);
}
