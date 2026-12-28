"use client";

import { Minus, Plus } from "lucide-react";
import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { useI18n } from "@/components/I18nProvider";
import { useInView } from "@/hooks/useInView";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useWebGL } from "@/hooks/useWebGL";
import { initialControls, MAX_PITCH, ZOOM, type CoreControls } from "./controls";
import { CoreFallback } from "./CoreFallback";
import { orbits, type OrbitId } from "./orbits";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function CoreStage() {
  const { t } = useI18n();
  const webgl = useWebGL();
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const lite = useMediaQuery("(max-width: 767px), (pointer: coarse)");
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage);

  const controlsRef = useRef<CoreControls>({ ...initialControls });
  const invalidateRef = useRef<() => void>(() => {});
  const last = useRef({ x: 0, y: 0 });

  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [highlight, setHighlight] = useState<OrbitId | null>(null);

  const onReady = useCallback(() => setReady(true), []);
  const onFail = useCallback(() => setFailed(true), []);

  const isStatic = webgl === false || failed;
  const interactive = ready && !isStatic;

  useEffect(() => {
    const onMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      controlsRef.current.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      controlsRef.current.pointerY = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    controlsRef.current.dragging = true;
    last.current = { x: event.clientX, y: event.clientY };
    invalidateRef.current();
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const controls = controlsRef.current;
    if (controls.dragging) {
      controls.yaw += (event.clientX - last.current.x) * 0.008;
      // Trên cảm ứng, vuốt dọc dành cho cuộn trang nên chỉ xoay ngang.
      if (event.pointerType === "mouse") {
        controls.pitch = clamp(controls.pitch + (event.clientY - last.current.y) * 0.006, -MAX_PITCH, MAX_PITCH);
      }
      last.current = { x: event.clientX, y: event.clientY };
    } else {
      const box = event.currentTarget.getBoundingClientRect();
      const distance = Math.hypot(event.clientX - box.left - box.width / 2, event.clientY - box.top - box.height / 2);
      controls.hovering = event.pointerType === "mouse" && distance < Math.min(box.width, box.height) * 0.3;
    }
    invalidateRef.current();
  };

  const endDrag = () => {
    controlsRef.current.dragging = false;
    invalidateRef.current();
  };

  const onPointerLeave = () => {
    controlsRef.current.hovering = false;
    invalidateRef.current();
  };

  const changeZoom = (step: number) => {
    const next = clamp(Math.round((zoom + step) * 100) / 100, ZOOM.min, ZOOM.max);
    setZoom(next);
    controlsRef.current.zoom = next;
    invalidateRef.current();
  };

  const toggleOrbit = (id: OrbitId) => {
    const next = highlight === id ? null : id;
    setHighlight(next);
    controlsRef.current.highlight = next;
    invalidateRef.current();
  };

  return (
    <div className="flex flex-col items-center">
      <div
        ref={stage}
        className={`relative aspect-square w-full max-w-[min(100%,72svh)] touch-pan-y select-none ${interactive ? "cursor-grab active:cursor-grabbing" : ""}`}
        onPointerDown={interactive ? onPointerDown : undefined}
        onPointerMove={interactive ? onPointerMove : undefined}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={onPointerLeave}
      >
        <div role="img" aria-label={t.core.label} className="absolute inset-0">
          <CoreFallback
            className={`absolute inset-0 size-full transition-opacity duration-700 ${interactive ? "opacity-0" : "opacity-100"}`}
          />
          {webgl && !failed && (
            // Canvas rộng hơn khung 36% để quỹ đạo không bị cắt khi phóng to. Trường nhìn trong HeroScene đã bù phần này.
            <div className={`pointer-events-none absolute -inset-[18%] transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
              <SceneBoundary onError={onFail}>
                <HeroScene
                  controlsRef={controlsRef}
                  invalidateRef={invalidateRef}
                  visible={visible}
                  lite={lite}
                  reducedMotion={reducedMotion}
                  onReady={onReady}
                  onLost={onFail}
                />
              </SceneBoundary>
            </div>
          )}
        </div>
      </div>

      <div className="relative -mt-2 flex min-h-20 flex-col items-center gap-2 text-sm text-muted">
        {interactive ? (
          <>
            <div className="flex flex-wrap items-center justify-center gap-1">
              <button type="button" className="icon-button" aria-label={t.core.zoomOut} disabled={zoom <= ZOOM.min} onClick={() => changeZoom(-ZOOM.step)}>
                <Minus size={16} aria-hidden="true" />
              </button>
              <div role="group" aria-label={t.core.orbits} className="flex">
                {orbits.map((orbit) => (
                  <button
                    key={orbit.id}
                    type="button"
                    aria-pressed={highlight === orbit.id}
                    onClick={() => toggleOrbit(orbit.id)}
                    className="flex min-h-11 items-center gap-2 rounded-lg px-3 transition-colors hover:text-text aria-pressed:bg-surface aria-pressed:text-text"
                  >
                    <span className="size-2 rotate-45" style={{ background: orbit.color }} aria-hidden="true" />
                    {t.core[orbit.id]}
                  </button>
                ))}
              </div>
              <button type="button" className="icon-button" aria-label={t.core.zoomIn} disabled={zoom >= ZOOM.max} onClick={() => changeZoom(ZOOM.step)}>
                <Plus size={16} aria-hidden="true" />
              </button>
            </div>
            <p>{t.core.hint}</p>
          </>
        ) : (
          <p role="status" className="max-w-xs text-center">
            {isStatic ? t.core.staticHint : t.core.loading}
          </p>
        )}
      </div>
    </div>
  );
}

/** Lỗi khi tải hoặc dựng cảnh 3D chỉ thay mô hình bằng hình tĩnh, không ảnh hưởng phần còn lại. */
class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { broken: boolean }> {
  state = { broken: false };

  static getDerivedStateFromError() {
    return { broken: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.broken ? null : this.props.children;
  }
}
