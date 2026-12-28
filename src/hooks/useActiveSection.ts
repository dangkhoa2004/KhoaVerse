import { useEffect, useState } from "react";
import type { SectionId } from "@/types";

/** Section đang nằm ở khoảng 40% phía trên màn hình. Cuối trang luôn là section cuối. */
export function useActiveSection(ids: readonly SectionId[], enabled: boolean): SectionId {
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current: SectionId = ids[0]!;
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && (atBottom || element.getBoundingClientRect().top <= line)) current = id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ids, enabled]);

  return active;
}
