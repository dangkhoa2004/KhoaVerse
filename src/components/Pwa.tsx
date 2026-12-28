"use client";

import { Download } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";
import { useI18n } from "@/components/I18nProvider";
import { canInstall, install, registerServiceWorker, subscribeInstall } from "@/lib/pwa";

/** Đăng ký service worker sau khi trang tải xong để không tranh băng thông với nội dung chính. */
export function ServiceWorker() {
  useEffect(() => {
    const start = () => void registerServiceWorker();
    if (document.readyState === "complete") return start();
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);
  return null;
}

/** Chỉ hiện khi trình duyệt cho phép cài và ứng dụng chưa được cài. */
export function InstallButton() {
  const { t } = useI18n();
  const available = useSyncExternalStore(subscribeInstall, canInstall, () => false);
  if (!available) return null;
  return (
    <button type="button" className="text-link" onClick={() => void install()}>
      <Download size={18} aria-hidden="true" />
      {t.footer.install}
    </button>
  );
}
