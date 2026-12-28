"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef } from "react";
import { useI18n } from "@/components/I18nProvider";
import { CodeBackdrop } from "@/components/effects/Parallax";
import { profile } from "@/data/profile";
import { useAudioPlaying } from "@/hooks/useAudioPlaying";
import { useEffectsEnabled } from "@/hooks/useEffectsEnabled";
import { playAudio, readSpectrum, stopAudio } from "@/lib/audio";

const REST = 260;
const BARS = 72;
const words = profile.tagline.split(" ");

/** Tagline cỡ lớn có độ đậm chạy theo con trỏ và theo nhạc, đi cùng audio visualizer tối giản. */
export function Soundstage() {
  const { t } = useI18n();
  const playing = useAudioPlaying();
  const enabled = useEffectsEnabled();
  const root = useRef<HTMLElement>(null);
  const tagline = useRef<HTMLParagraphElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = root.current;
    const line = tagline.current;
    const surface = canvas.current;
    const context = surface?.getContext("2d");
    if (!section || !line || !surface || !context) return;

    const letters = [...line.querySelectorAll<HTMLElement>("[data-letter]")];
    const weights = letters.map(() => REST);
    const bars = new Float32Array(BARS);
    let pointer: { x: number; y: number } | null = null;
    let waveStart = -1;
    let frame = 0;
    let visible = false;

    const drawBars = (spectrum: Uint8Array | null) => {
      const { width, height } = surface;
      const slot = width / BARS;
      context.clearRect(0, 0, width, height);
      let moving = false;
      for (let i = 0; i < BARS; i++) {
        // Đối xứng từ giữa ra hai bên, âm trầm nằm ở giữa.
        const bin = Math.floor(Math.abs(i - (BARS - 1) / 2) * 1.3) + 1;
        const target = spectrum ? (spectrum[bin]! / 255) ** 1.5 : 0;
        bars[i]! += (target - bars[i]!) * 0.3;
        if (bars[i]! > 0.004) moving = true;
        const size = Math.max(slot * 0.32, bars[i]! * height);
        context.fillStyle = i % 9 === 4 ? "#22d3ee" : "#8b5cf6";
        context.globalAlpha = 0.4 + bars[i]! * 0.6;
        context.fillRect(i * slot + slot * 0.34, (height - size) / 2, slot * 0.32, size);
      }
      return moving;
    };

    const tick = (now: number) => {
      const spectrum = readSpectrum();
      const boxes = pointer ? letters.map((letter) => letter.getBoundingClientRect()) : null;
      let settled = true;
      const targets = letters.map((_, index) => {
        let target = REST;
        if (boxes && pointer) {
          const box = boxes[index]!;
          const distance = Math.hypot(pointer.x - box.left - box.width / 2, (pointer.y - box.top - box.height / 2) * 0.7);
          target = Math.max(target, REST + 640 * Math.exp(-((distance / 150) ** 2)));
        }
        if (waveStart >= 0) {
          const position = (now - waveStart) / 70 - 4 - index;
          target = Math.max(target, REST + 640 * Math.exp(-((position / 2.6) ** 2)));
        }
        if (spectrum) target = Math.max(target, REST + 640 * (spectrum[index * 2 + 2]! / 255) ** 1.6);
        return target;
      });
      if (waveStart >= 0) {
        settled = false;
        if ((now - waveStart) / 70 > letters.length + 12) waveStart = -1;
      }
      letters.forEach((letter, index) => {
        weights[index]! += (targets[index]! - weights[index]!) * 0.16;
        if (Math.abs(targets[index]! - weights[index]!) > 1) settled = false;
        letter.style.fontWeight = weights[index]!.toFixed(0);
      });
      const moving = drawBars(spectrum);
      frame = visible && (spectrum || pointer || moving || !settled) ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (!frame && visible && enabled) frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      surface.width = surface.clientWidth * ratio;
      surface.height = surface.clientHeight * ratio;
      drawBars(null);
      wake();
    };
    const onMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      wake();
    };
    const onLeave = () => {
      pointer = null;
    };

    const intersection = new IntersectionObserver(
      ([entry]) => {
        const next = entry?.isIntersecting ?? false;
        if (next && !visible) waveStart = performance.now();
        visible = next;
        wake();
      },
      { threshold: 0.35 },
    );
    const size = new ResizeObserver(resize);
    intersection.observe(section);
    size.observe(surface);
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      size.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, playing]);

  let letterIndex = 0;

  return (
    <section ref={root} aria-label={t.sound.label} className="relative isolate overflow-x-clip border-t border-line py-20 sm:py-28">
      <CodeBackdrop left="~" right="♪" />
      <div className="container-page">
        <p
          ref={tagline}
          className="font-display text-[clamp(3.4rem,19vw,6rem)] leading-[1.02] tracking-[-0.02em] [font-stretch:112%] lg:text-[clamp(4rem,8.1vw,7rem)]"
        >
          <span className="sr-only">{profile.tagline}</span>
          <span aria-hidden="true" className="flex flex-col lg:flex-row lg:justify-between lg:gap-6">
            {words.map((word) => (
              <span key={word} className="whitespace-nowrap">
                {[...word].map((letter) => (
                  <span key={letterIndex++} data-letter="" style={{ fontWeight: REST }}>
                    {letter}
                  </span>
                ))}
              </span>
            ))}
          </span>
        </p>
        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
          <button type="button" className="btn btn-secondary shrink-0 self-start sm:min-w-44" onClick={playing ? stopAudio : playAudio}>
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
            {playing ? t.sound.stop : t.sound.play}
          </button>
          <canvas ref={canvas} aria-hidden="true" className="h-20 w-full min-w-0 sm:flex-1" />
        </div>
      </div>
    </section>
  );
}
