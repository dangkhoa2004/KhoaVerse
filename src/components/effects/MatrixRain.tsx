"use client";

import { useEffect, useRef } from "react";
import { useEffectsEnabled } from "@/hooks/useEffectsEnabled";

/** Mưa ký tự ghép từ cú pháp code và chữ cái tiếng Việt. */
const GLYPHS = "01{}<>/;=()[]+*&|#ĂÂĐÊÔƠƯKHOAVERSE";
const CELL = 18;
const FRAME_MS = 1000 / 18;

export function MatrixRain({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const enabled = useEffectsEnabled();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || !enabled) return;

    let drops: number[] = [];
    let frame = 0;
    let last = 0;
    let visible = false;

    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      const rows = canvas.height / CELL;
      drops = Array.from({ length: Math.ceil(canvas.width / CELL) }, () => Math.random() * -rows * 1.4);
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (now - last < FRAME_MS) return;
      last = now;
      // Làm mờ dần các ký tự cũ mà vẫn giữ nền trong suốt.
      context.globalCompositeOperation = "destination-out";
      context.fillStyle = "rgb(0 0 0 / 0.11)";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.globalCompositeOperation = "source-over";
      context.font = `500 ${CELL - 3}px ui-monospace, Consolas, monospace`;
      drops.forEach((row, column) => {
        const y = Math.floor(row) * CELL;
        if (y > 0) {
          context.fillStyle = column % 5 === 0 ? "#22d3ee" : column % 3 === 0 ? "#3b82f6" : "#8b5cf6";
          context.fillText(GLYPHS[Math.floor(Math.random() * GLYPHS.length)]!, column * CELL, y);
        }
        drops[column] = y > canvas.height && Math.random() > 0.96 ? Math.random() * -14 : row + 0.55 + (column % 4) * 0.13;
      });
    };

    const update = () => {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden) frame = requestAnimationFrame(draw);
    };

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      update();
    });
    const size = new ResizeObserver(resize);
    intersection.observe(canvas);
    size.observe(canvas);
    document.addEventListener("visibilitychange", update);
    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      size.disconnect();
      document.removeEventListener("visibilitychange", update);
      context.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [enabled]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 size-full ${className}`} />;
}
