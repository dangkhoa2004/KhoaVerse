import { useSyncExternalStore } from "react";

const STORAGE_KEY = "khoaverse:effects";
const REDUCED = "(prefers-reduced-motion: reduce)";
const listeners = new Set<() => void>();
let memory: boolean | null = null;

/** Người dùng tự chọn thì theo lựa chọn đó, nếu chưa thì theo thiết lập giảm chuyển động của hệ thống. */
function read(): boolean {
  if (memory === null) {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) memory = stored === "on";
    } catch {
      // Trình duyệt chặn localStorage: dùng thiết lập hệ thống.
    }
  }
  return memory ?? !window.matchMedia(REDUCED).matches;
}

export function setEffectsEnabled(enabled: boolean) {
  memory = enabled;
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    // Vẫn áp dụng trong phiên này.
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  const media = window.matchMedia(REDUCED);
  listeners.add(notify);
  media.addEventListener("change", notify);
  return () => {
    listeners.delete(notify);
    media.removeEventListener("change", notify);
  };
}

/** false khi hiệu ứng chuyển động đang tắt. Server luôn trả về true. */
export function useEffectsEnabled(): boolean {
  return useSyncExternalStore(subscribe, read, () => true);
}
