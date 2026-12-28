"use client";

import Link from "next/link";
import { useI18n } from "@/components/I18nProvider";
import { projects } from "@/data/projects";
import { orbits, type OrbitId } from "./orbits";

const CHIP_GAP = 5;

export interface Anchor {
  /** Vị trí vệ tinh và kích thước khung 3D, tính bằng px. */
  x: number;
  y: number;
  width: number;
  height: number;
}

export const projectsIn = (group: OrbitId) => projects.filter((project) => project.category === group);

/** Vị trí từng nhánh, dùng chung cho việc vẽ và việc xác định vùng giữ danh sách mở. */
export function layoutBranches(group: OrbitId, anchor: Anchor) {
  const count = projectsIn(group).length;
  const chipWidth = Math.min(258, anchor.width * 0.66);
  const chipHeight = anchor.width < 400 ? 35 : 40;
  const total = count * (chipHeight + CHIP_GAP) - CHIP_GAP;
  const toRight = anchor.x < anchor.width / 2;
  const left = toRight
    ? Math.min(anchor.x + 72, anchor.width - chipWidth)
    : Math.max(anchor.x - 72 - chipWidth, 0);
  const top = total > anchor.height ? (anchor.height - total) / 2 : Math.min(Math.max(anchor.y - total / 2, 0), anchor.height - total);
  return { chipWidth, chipHeight, left, top, total, toRight };
}

interface Props {
  id: string;
  group: OrbitId;
  anchor: Anchor;
  onEnter: () => void;
  onLeave: () => void;
}

/** Các nhánh mọc từ vệ tinh, mỗi nhánh dẫn tới một dự án. */
export function RepoBranches({ id, group, anchor, onEnter, onLeave }: Props) {
  const { t } = useI18n();
  const items = projectsIn(group);
  const color = orbits.find((orbit) => orbit.id === group)!.color;
  const { chipWidth, chipHeight, left, top, total, toRight } = layoutBranches(group, anchor);
  const edge = toRight ? left : left + chipWidth;
  const hasRepository = items.some((project) => project.sourceUrl);

  return (
    <div id={id} key={group} className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2" style={{ width: anchor.width, height: anchor.height }}>
      <svg width={anchor.width} height={anchor.height} className="absolute inset-0 overflow-visible" fill="none" aria-hidden="true">
        {items.map((project, index) => {
          const y = top + index * (chipHeight + CHIP_GAP) + chipHeight / 2;
          const middle = (anchor.x + edge) / 2;
          return (
            <path
              key={project.slug}
              className="branch"
              style={{ animationDelay: `${index * 35}ms` }}
              pathLength={1}
              d={`M${anchor.x} ${anchor.y}C${middle} ${anchor.y} ${middle} ${y} ${edge} ${y}`}
              stroke={color}
              strokeWidth={1.75}
            />
          );
        })}
        <circle cx={anchor.x} cy={anchor.y} r={17} stroke={color} strokeWidth={1.5} className="sprout [transform-box:fill-box] [transform-origin:center]" />
      </svg>
      <ul onPointerEnter={onEnter} onPointerLeave={onLeave} aria-label={t.core.listTitle(t.core[group], items.length)}>
        {items.map((project, index) => (
          <li
            key={project.slug}
            className="sprout absolute"
            style={{
              left,
              top: top + index * (chipHeight + CHIP_GAP),
              width: chipWidth,
              height: chipHeight,
              transformOrigin: toRight ? "left center" : "right center",
              animationDelay: `${160 + index * 45}ms`,
            }}
          >
            <Link
              href={`/projects/${project.slug}`}
              className="pointer-events-auto flex size-full items-center justify-between gap-3 rounded-tr-lg rounded-bl-lg border bg-[#0d1326]/95 px-3 text-sm font-medium transition-colors [corner-shape:bevel] hover:bg-raised"
              style={{ borderColor: color }}
            >
              <span className="truncate">{project.name}</span>
              <span className="shrink-0 text-xs font-normal text-muted">{project.tech[0]}</span>
            </Link>
          </li>
        ))}
      </ul>
      {!hasRepository && (
        <p className="sprout absolute rounded-md bg-[#0d1326]/90 px-3 py-1.5 text-sm text-muted" style={{ left, top: top + total + 8, width: chipWidth, animationDelay: "320ms" }}>
          {t.core.gameNote}
        </p>
      )}
    </div>
  );
}
