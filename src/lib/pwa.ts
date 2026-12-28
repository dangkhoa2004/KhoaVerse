import { asset } from "@/lib/site";

/** Sự kiện của Chrome và Edge, chưa có trong thư viện kiểu của TypeScript. */
interface InstallPromptEvent extends Event {
  prompt(): Promise<{ outcome: "accepted" | "dismissed" }>;
}

let installPrompt: InstallPromptEvent | null = null;
const listeners = new Set<() => void>();

function update(next: InstallPromptEvent | null) {
  installPrompt = next;
  listeners.forEach((listener) => listener());
}

if (typeof window !== "undefined") {
  // Giữ lời mời cài đặt để người dùng tự mở bằng nút, thay vì trình duyệt tự bật lên.
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    update(event as InstallPromptEvent);
  });
  window.addEventListener("appinstalled", () => update(null));
}

export function subscribeInstall(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const canInstall = () => installPrompt !== null;

export async function install() {
  const event = installPrompt;
  if (!event) return;
  // Mỗi sự kiện chỉ mở được một lần.
  update(null);
  await event.prompt();
}

/** Chỉ chạy ở bản production, để next dev không bị dính tệp cũ. */
export async function registerServiceWorker() {
  if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
  try {
    await navigator.serviceWorker.register(asset("/sw.js"), { scope: asset("/") });
    const { active } = await navigator.serviceWorker.ready;
    const loaded = performance.getEntriesByType("resource").map(({ name }) => name.split("#")[0]!);
    const urls = [location.href.split("#")[0]!, ...loaded].filter((url) => url.startsWith(location.origin));
    active?.postMessage({ type: "warm", urls: [...new Set(urls)] });
  } catch {
    // Trình duyệt chặn service worker (ví dụ chế độ ẩn danh): website vẫn chạy bình thường.
  }
}
