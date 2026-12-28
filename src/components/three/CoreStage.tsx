"use client";

import { Minus, Plus } from "lucide-react";
import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { useI18n } from "@/components/I18nProvider";
import { useDeny } from "@/hooks/useDeny";
import { useEffectsEnabled } from "@/hooks/useEffectsEnabled";
import { useInView } from "@/hooks/useInView";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useWebGL } from "@/hooks/useWebGL";
import { scrollToTarget } from "@/lib/scroll";
import { createControls, MAX_PITCH, ZOOM, type CoreControls } from "./controls";
import { CoreFallback, staticSatellites } from "./CoreFallback";
import { orbits, type OrbitId } from "./orbits";
import { layoutBranches, projectsIn, RepoBranches, type Anchor } from "./RepoBranches";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function CoreStage() {
  const { t } = useI18n();
  const webgl = useWebGL();
  const reducedMotion = !useEffectsEnabled();
  const lite = useMediaQuery("(max-width: 767px), (pointer: coarse)");
  const listId = useId();
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage);

  const controlsRef = useRef<CoreControls>(null!);
  if (controlsRef.current === null) controlsRef.current = createControls();
  const invalidateRef = useRef<() => void>(() => {});
  const last = useRef({ x: 0, y: 0 });
  const closeTimer = useRef(0);

  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [list, setList] = useState<{ group: OrbitId; anchor: Anchor; pinned: boolean } | null>(null);

  const onReady = useCallback(() => setReady(true), []);
  const onFail = useCallback(() => setFailed(true), []);

  const isStatic = webgl === false || failed;
  const interactive = ready && !isStatic;

  const keepOpen = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = 0;
  }, []);

  const closeList = useCallback(() => {
    keepOpen();
    setList(null);
    controlsRef.current.highlight = null;
    controlsRef.current.paused = false;
    invalidateRef.current();
  }, [keepOpen]);

  const scheduleClose = () => {
    if (!closeTimer.current) closeTimer.current = window.setTimeout(closeList, 650);
  };

  const openList = (group: OrbitId, pinned: boolean) => {
    keepOpen();
    if (!stage.current) return;
    if (list?.group === group) {
      if (pinned && !list.pinned) setList({ ...list, pinned });
      return;
    }
    const { width, height } = stage.current.getBoundingClientRect();
    const position = (interactive ? controlsRef.current.satellites : staticSatellites)[group];
    setList({ group, pinned, anchor: { x: position.x * width, y: position.y * height, width, height } });
    controlsRef.current.highlight = group;
    controlsRef.current.paused = true;
    controlsRef.current.hovering = false;
    invalidateRef.current();
  };

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!list) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeList();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", closeList);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", closeList);
    };
  }, [list, closeList]);

  useEffect(() => {
    const onMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      controlsRef.current.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      controlsRef.current.pointerY = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  /** Vệ tinh nằm dưới con trỏ, nếu có. Vùng nhận lớn hơn chấm sáng để dễ trúng. */
  const satelliteAt = (event: PointerEvent<HTMLDivElement>): OrbitId | null => {
    const box = event.currentTarget.getBoundingClientRect();
    const satellites = interactive ? controlsRef.current.satellites : staticSatellites;
    const radius = event.pointerType === "mouse" ? 26 : 34;
    let nearest: OrbitId | null = null;
    let best = radius;
    for (const { id } of orbits) {
      const distance = Math.hypot(event.clientX - box.left - satellites[id].x * box.width, event.clientY - box.top - satellites[id].y * box.height);
      if (distance < best) {
        best = distance;
        nearest = id;
      }
    }
    return nearest;
  };

  /** Con trỏ còn ở vùng giữa vệ tinh và các nhánh thì giữ danh sách mở. */
  const insideList = (event: PointerEvent<HTMLDivElement>) => {
    if (!list) return false;
    const box = event.currentTarget.getBoundingClientRect();
    const { left, top, total, chipWidth } = layoutBranches(list.group, list.anchor);
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    const pad = 32;
    return (
      x > Math.min(left, list.anchor.x) - pad &&
      x < Math.max(left + chipWidth, list.anchor.x) + pad &&
      y > Math.min(top, list.anchor.y) - pad &&
      y < Math.max(top + total, list.anchor.y) + pad
    );
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const satellite = satelliteAt(event);
    if (satellite) {
      openList(satellite, true);
      return;
    }
    if (list) closeList();
    if (!interactive) return;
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
      invalidateRef.current();
      return;
    }
    if (event.pointerType !== "mouse") return;

    const satellite = satelliteAt(event);
    if (satellite && !list?.pinned && !insideList(event)) openList(satellite, false);
    else if (list && !list.pinned) {
      if (insideList(event)) keepOpen();
      else scheduleClose();
    }

    const box = event.currentTarget.getBoundingClientRect();
    const distance = Math.hypot(event.clientX - box.left - box.width / 2, event.clientY - box.top - box.height / 2);
    controls.hovering = !list && distance < Math.min(box.width, box.height) * 0.3;
    invalidateRef.current();
  };

  const endDrag = () => {
    controlsRef.current.dragging = false;
    invalidateRef.current();
  };

  const onPointerLeave = () => {
    controlsRef.current.hovering = false;
    if (list && !list.pinned) scheduleClose();
    invalidateRef.current();
  };

  const changeZoom = (step: number) => {
    const next = clamp(Math.round((zoom + step) * 100) / 100, ZOOM.min, ZOOM.max);
    setZoom(next);
    controlsRef.current.zoom = next;
    closeList();
  };

  return (
    <div className="relative flex flex-col items-center">
      <div
        ref={stage}
        className={`relative aspect-square w-full max-w-[min(100%,72svh)] touch-pan-y select-none ${interactive ? "cursor-grab active:cursor-grabbing" : ""}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={onPointerLeave}
      >
        <div role="img" aria-label={t.core.label} className={`absolute inset-0 transition-opacity duration-300 ${list ? "opacity-45" : ""}`}>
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
        <div className="flex flex-wrap items-center justify-center gap-1">
          {interactive && <ZoomButton direction="out" atLimit={zoom <= ZOOM.min} onZoom={() => changeZoom(-ZOOM.step)} />}
          <div role="group" aria-label={t.core.orbits} className="flex max-sm:order-first max-sm:w-full max-sm:justify-center">
            {orbits.map((orbit) => {
              const open = list?.group === orbit.id;
              return (
                <button
                  key={orbit.id}
                  type="button"
                  aria-expanded={open}
                  aria-controls={open ? listId : undefined}
                  onPointerEnter={(event) => event.pointerType === "mouse" && !list?.pinned && openList(orbit.id, false)}
                  onPointerLeave={() => list && !list.pinned && scheduleClose()}
                  onClick={() => {
                    if (open && list.pinned) return closeList();
                    openList(orbit.id, true);
                    // Màn hình nhỏ: đưa mô hình vào tầm nhìn nếu phần trên đang bị khuất.
                    if (stage.current && stage.current.getBoundingClientRect().top < 60) scrollToTarget(stage.current);
                  }}
                  className="flex min-h-11 items-center gap-2 rounded-lg px-3 transition-colors hover:text-text aria-expanded:bg-surface aria-expanded:text-text"
                >
                  <span className="size-2 rotate-45" style={{ background: orbit.color }} aria-hidden="true" />
                  {t.core[orbit.id]}
                  <span className="tabular-nums">{projectsIn(orbit.id).length}</span>
                </button>
              );
            })}
          </div>
          {interactive && <ZoomButton direction="in" atLimit={zoom >= ZOOM.max} onZoom={() => changeZoom(ZOOM.step)} />}
        </div>
        <p role="status" className="max-w-sm text-center">
          {interactive ? t.core.hint : isStatic ? t.core.staticHint : t.core.loading}
        </p>
      </div>

      {list && <RepoBranches id={listId} group={list.group} anchor={list.anchor} onEnter={keepOpen} onLeave={() => !list.pinned && scheduleClose()} />}
    </div>
  );
}

/** Tới giới hạn thì nút rung và báo đỏ thay vì im lặng. */
function ZoomButton({ direction, atLimit, onZoom }: { direction: "in" | "out"; atLimit: boolean; onZoom: () => void }) {
  const { t } = useI18n();
  const { denied, deny } = useDeny(900);
  const Icon = direction === "in" ? Plus : Minus;
  return (
    <button
      type="button"
      className={`icon-button ${denied ? "bg-[#2a0f18] text-danger" : atLimit ? "opacity-50" : ""}`}
      aria-label={direction === "in" ? t.core.zoomIn : t.core.zoomOut}
      aria-disabled={atLimit}
      onClick={(event) => (atLimit ? deny(event.currentTarget) : onZoom())}
    >
      <Icon size={16} aria-hidden="true" />
      <span role="status" className="sr-only">
        {denied && t.core.zoomLimit}
      </span>
    </button>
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
