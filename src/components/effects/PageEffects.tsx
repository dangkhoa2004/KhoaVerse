"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useEffectsEnabled } from "@/hooks/useEffectsEnabled";
import { scrollToTarget, setLenis } from "@/lib/scroll";

/** Các hiệu ứng dùng chung cho cả trang: cuộn mượt, gợn sóng khi nhấn nút, parallax dự phòng. */
export function PageEffects() {
  const enabled = useEffectsEnabled();
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.documentElement.dataset.motion = enabled ? "on" : "off";
    if (!enabled) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.11, wheelMultiplier: 1 });
    lenisRef.current = lenis;
    setLenis(lenis);
    return () => {
      lenis.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, [enabled]);

  // Màn mở đầu chạy xong thì khóa lại, để bật tắt hiệu ứng không làm nó phát lại.
  useEffect(() => {
    const timer = window.setTimeout(() => (document.documentElement.dataset.splash = "off"), 2600);
    return () => window.clearTimeout(timer);
  }, []);

  // Nút hút nhẹ về phía con trỏ.
  useEffect(() => {
    if (!enabled) return;
    let current: HTMLElement | null = null;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const button = (event.target as Element).closest<HTMLElement>(".btn");
      if (button !== current) {
        current?.style.removeProperty("translate");
        current = button;
      }
      if (!button) return;
      const box = button.getBoundingClientRect();
      const x = (event.clientX - box.left - box.width / 2) * 0.14;
      const y = (event.clientY - box.top - box.height / 2) * 0.22;
      button.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      current?.style.removeProperty("translate");
    };
  }, [enabled]);

  // Bỏ quán tính còn dư khi chuyển trang để trang mới không bị kéo trôi.
  useEffect(() => {
    lenisRef.current?.stop();
    lenisRef.current?.start();
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const target = link && document.getElementById(link.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      if (window.location.hash !== link.hash) window.history.pushState(null, "", link.hash);
      if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
      target.focus({ preventScroll: true });
      scrollToTarget(target);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const onPointerDown = (event: PointerEvent) => {
      const button = (event.target as Element).closest<HTMLElement>(".btn");
      if (!button || button.getAttribute("aria-disabled") === "true") return;
      const box = button.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.left = `${event.clientX - box.left}px`;
      ripple.style.top = `${event.clientY - box.top}px`;
      ripple.addEventListener("animationend", () => ripple.remove());
      button.append(ripple);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [enabled]);

  // Trình duyệt có scroll-driven animations chạy parallax bằng CSS, ngoài luồng chính. Phần này chỉ cho trình duyệt cũ.
  useEffect(() => {
    if (!enabled || CSS.supports("animation-timeline: view()")) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      for (const element of document.querySelectorAll<HTMLElement>(".parallax, .parallax-page")) {
        const shift = parseFloat(getComputedStyle(element).getPropertyValue("--shift")) || 0;
        if (element.classList.contains("parallax-page")) {
          element.style.translate = `0 ${(-shift * window.scrollY) / Math.max(1, document.documentElement.scrollHeight - height)}px`;
          continue;
        }
        const box = element.parentElement!.getBoundingClientRect();
        if (box.bottom < -200 || box.top > height + 200) continue;
        const progress = Math.min(1, Math.max(0, (height - box.top) / (height + box.height)));
        element.style.translate = `0 ${shift * (1 - 2 * progress)}px`;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      document.querySelectorAll<HTMLElement>(".parallax, .parallax-page").forEach((element) => element.style.removeProperty("translate"));
    };
  }, [enabled, pathname]);

  return null;
}
