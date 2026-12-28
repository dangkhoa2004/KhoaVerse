"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  /** Vị trí trong nhóm, dùng để các mục hiện lần lượt. */
  index?: number;
  as?: "div" | "li" | "article";
}

/** Hiện dần khi cuộn tới, một lần duy nhất. Layout có thẻ noscript để nội dung vẫn hiện khi không có JavaScript. */
export function Reveal({ children, className, index = 0, as = "div" }: Props) {
  const Tag = m[as];
  return (
    <Tag
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: Math.min(index, 6) * 0.07, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </Tag>
  );
}
