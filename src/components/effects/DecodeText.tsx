"use client";

import { useEffect, useRef, useState } from "react";
import { useEffectsEnabled } from "@/hooks/useEffectsEnabled";

const GLYPHS = "01<>/{}#=+*KV";
const STEP_MS = 34;

/** Chữ được "giải mã" khi cuộn tới. Ký tự thật luôn giữ chỗ nên bố cục không xê dịch. */
export function DecodeText({ text }: { text: string }) {
  return <Decoder key={text} text={text} />;
}

function Decoder({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const enabled = useEffectsEnabled();
  const [step, setStep] = useState<number | null>(null);
  const total = text.length + 8;

  useEffect(() => {
    const element = ref.current;
    if (!element || !enabled) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        let current = 0;
        timer = window.setInterval(() => {
          current += 1;
          setStep(current >= total ? null : current);
          if (current >= total) window.clearInterval(timer);
        }, STEP_MS);
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [enabled, total]);

  const scrambling = enabled && step !== null;
  let index = 0;

  return (
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {!scrambling
          ? text
          : text.split(" ").map((word, wordIndex) => {
              const letters = [...word].map((letter) => {
                const position = index++;
                const hidden = position > step - 8;
                return (
                  <span
                    key={position}
                    className={hidden ? "decode" : undefined}
                    data-glyph={hidden ? GLYPHS[(position * 7 + step * 3) % GLYPHS.length] : undefined}
                  >
                    {letter}
                  </span>
                );
              });
              index++;
              return (
                <span key={wordIndex}>
                  {wordIndex > 0 && " "}
                  <span className="whitespace-nowrap">{letters}</span>
                </span>
              );
            })}
      </span>
    </span>
  );
}
