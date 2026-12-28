import { CoreFallback } from "@/components/three/CoreFallback";
import type { Project } from "@/types";
import type { ReactNode } from "react";
import { smallScenes } from "./small-scenes";

const scenes: Partial<Record<Project["thumbnail"], () => ReactNode>> = {
  forge: ForgeArt,
  realm: RealmArt,
  ...smallScenes,
};

/** Thumbnail vẽ bằng SVG, không cần tải ảnh. */
export function ProjectArt({ kind }: { kind: Project["thumbnail"] }) {
  const Scene = scenes[kind];
  if (Scene) return <Scene />;
  return <CoreFallback className="size-full bg-[radial-gradient(circle,#1f1a4a,#0d1122_70%)]" />;
}

/** KhoaForge: ba lớp Components, Templates, Studio xếp chồng theo phối cảnh đẳng trục. */
function ForgeArt() {
  const iso = (x: number, y: number) => `matrix(.74 .427 -.74 .427 ${x} ${y})`;
  return (
    <svg viewBox="0 0 640 400" className="size-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="640" height="400" fill="#0f1426" />
      <g stroke="#1b2440">
        {Array.from({ length: 17 }, (_, i) => (
          <path key={i} d={`M${-400 + i * 80} 0l693 400M${-240 + i * 80} 400L${453 + i * 80} 0`} />
        ))}
      </g>
      <g transform={iso(320, 182)}>
        <rect width="230" height="230" fill="#141b30" stroke="#3b82f6" strokeWidth="2" />
        {Array.from({ length: 16 }, (_, i) => (
          <rect
            key={i}
            x={14 + (i % 4) * 52}
            y={14 + Math.floor(i / 4) * 52}
            width="44"
            height="44"
            fill={i % 5 === 2 ? "#3b82f6" : i % 7 === 4 ? "#8b5cf6" : "#26314f"}
          />
        ))}
      </g>
      <g transform={iso(320, 102)}>
        <rect width="230" height="230" fill="#171f38" fillOpacity=".94" stroke="#8b5cf6" strokeWidth="2" />
        <rect x="14" y="14" width="202" height="16" fill="#2b3658" />
        <rect x="14" y="42" width="112" height="76" fill="#8b5cf6" />
        <path d="M140 48h76M140 66h76M140 84h48" stroke="#46547f" strokeWidth="9" />
        <path d="M14 132h60v84H14zM85 132h60v84H85zM156 132h60v84h-60z" fill="#26314f" />
      </g>
      <g transform={iso(320, 22)}>
        <rect width="230" height="230" fill="#0c1122" fillOpacity=".95" stroke="#22d3ee" strokeWidth="2" />
        <path d="M120 0v230" stroke="#26314f" strokeWidth="2" />
        <path d="M16 28h54M32 48h66M32 68h40M48 88h50M32 108h52M16 128h30M16 160h62M32 180h48" stroke="#46547f" strokeWidth="8" />
        <path d="M32 48h26M48 88h18M16 160h20" stroke="#22d3ee" strokeWidth="8" />
        <path d="M134 20h82v96h-82z" fill="#1d2745" />
        <path d="M146 34h58v34h-58z" fill="#8b5cf6" />
        <path d="M146 84h58M146 100h34" stroke="#46547f" strokeWidth="7" />
        <path d="M134 130h36v80h-36zM180 130h36v80h-36z" fill="#1d2745" />
      </g>
    </svg>
  );
}

const TILE = 34;
const FIELD = [
  [4, 4, 3, 1, 1, 1, 1],
  [4, 3, 1, 1, 1, 2, 1],
  [3, 1, 1, 1, 1, 1, 0],
  [1, 1, 1, 1, 1, 0, 0],
  [1, 1, 1, 1, 0, 0, 0],
  [1, 1, 1, 1, 0, 0, 0],
  [1, 1, 1, 0, 0, 0, 0],
];
const isCrop = (row: number, column: number) => row >= 3 && row <= 5 && column >= 1 && column <= 3;

/** Tinh Linh Giới: hòn đảo khối vuông về đêm, có ruộng, suối và các tinh linh. */
function RealmArt() {
  return (
    <svg viewBox="0 0 640 400" className="size-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="realm-spirit">
          <stop offset="0" stopColor="#22d3ee" stopOpacity=".85" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="realm-sky" cx=".5" cy=".42" r=".6">
          <stop offset="0" stopColor="#2a2358" />
          <stop offset="1" stopColor="#0d1122" />
        </radialGradient>
      </defs>
      <rect width="640" height="400" fill="url(#realm-sky)" />
      {FIELD.flatMap((line, row) =>
        line.map((height, column) => {
          const x = 320 + (column - row) * TILE;
          const top = 112 + (column + row) * (TILE / 2) - height * 24;
          const water = height === 0;
          const crop = isCrop(row, column) && height === 1;
          const depth = 30 + height * 24;
          const h = TILE / 2;
          return (
            <g key={`${row}-${column}`}>
              <path d={`M${x - TILE} ${top + h}l${TILE} ${h}v${depth}l${-TILE} ${-h}z`} fill={water ? "#1b3f74" : "#4a3a7d"} />
              <path d={`M${x + TILE} ${top + h}l${-TILE} ${h}v${depth}l${TILE} ${-h}z`} fill={water ? "#163260" : "#33285c"} />
              <path
                d={`M${x} ${top}l${TILE} ${h}l${-TILE} ${h}l${-TILE} ${-h}z`}
                fill={water ? "#2f78d6" : crop ? "#43305f" : (row + column) % 2 ? "#3f7f7c" : "#48908a"}
              />
              {crop &&
                [-14, 0, 14].map((offset) => (
                  <path key={offset} d={`M${x + offset} ${top + h + 3}v-15m0 7l-5-6m5 6l5-6`} stroke="#7df0d0" strokeWidth="2.5" fill="none" />
                ))}
            </g>
          );
        }),
      )}
      <g transform="translate(456 170)">
        <path d="M-7 -36h14v50l-7 4-7-4z" fill="#57407e" />
        <path d="M0 -92l36 18-36 18-36-18z" fill="#b79dff" />
        <path d="M-36 -74l36 18v34l-36-18z" fill="#7a5ae0" />
        <path d="M36 -74l-36 18v34l36-18z" fill="#5f43c4" />
      </g>
      {[
        [352, 128, 8],
        [506, 236, 6],
        [176, 168, 7],
      ].map(([x, y, r]) => (
        <g key={x}>
          <circle cx={x} cy={y} r={r! * 4} fill="url(#realm-spirit)" />
          <path d={`M${x} ${y! - r!}l${r} ${r}l${-r!} ${r}l${-r!} ${-r!}z`} fill="#e6fdff" />
        </g>
      ))}
    </svg>
  );
}
