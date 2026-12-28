"use client";

import { animate } from "motion/mini";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { nextRevealVariant } from "@/components/effects/reveal-variants";
import { useEffectsEnabled } from "@/hooks/useEffectsEnabled";

interface Props {
  children: ReactNode;
  className?: string;
  /** Vị trí trong nhóm, dùng để các mục hiện lần lượt. */
  index?: number;
  as?: "div" | "li" | "article";
  style?: CSSProperties;
}

/**
 * Hiện khi cuộn tới, mỗi lần một kiểu ngẫu nhiên trong reveal-variants.ts.
 * Trước đó phần tử chỉ trong suốt (globals.css). Không có JavaScript thì thẻ noscript trong layout cho hiện ngay.
 */
export function Reveal({ children, className, index = 0, as: Tag = "div", style }: Props) {
  const root = useRef<HTMLElement>(null);
  const enabled = useEffectsEnabled();

  useEffect(() => {
    const element = root.current;
    if (!element || element.dataset.reveal === "done") return;
    if (!enabled) {
      element.dataset.reveal = "done";
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const { name, keyframes, duration } = nextRevealVariant();
        const delay = Math.min(index, 6) * 0.09;
        element.dataset.revealKind = name;
        animate(element, { opacity: [0, 1] }, { duration: 0.35, delay });
        animate(element, keyframes, { duration, delay, ease: [0.16, 0.9, 0.25, 1] }).then(() => {
          // Gỡ style tạm để tooltip, bóng và parallax bên trong không bị cắt hay lệch.
          element.dataset.reveal = "done";
          for (const property of ["opacity", "transform", "clip-path", "filter"]) element.style.removeProperty(property);
        });
      },
      { threshold: 0.08 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled, index]);

  return (
    <Tag ref={root as never} data-reveal="" className={className} style={style}>
      {children}
    </Tag>
  );
}
