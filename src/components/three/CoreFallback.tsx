import { centroid, icosahedronFaces, shrink, type Vec3 } from "@/lib/icosahedron";
import { orbits, type OrbitId } from "./orbits";

/** Hình chiếu 2D của chính mô hình 3D: dùng khi đang tải và khi không có WebGL. */
const YAW = 0.35;
const PITCH = 0.12;
const SCALE = 62;

function rotate([x, y, z]: Vec3, pitch: number, yaw: number): Vec3 {
  const x1 = x * Math.cos(yaw) + z * Math.sin(yaw);
  const z1 = -x * Math.sin(yaw) + z * Math.cos(yaw);
  return [x1, y * Math.cos(pitch) - z1 * Math.sin(pitch), y * Math.sin(pitch) + z1 * Math.cos(pitch)];
}

const point = (v: Vec3) => `${(v[0] * SCALE).toFixed(1)},${(-v[1] * SCALE).toFixed(1)}`;

const plates = icosahedronFaces(1.45)
  .map((face) => shrink(face, 0.88).map((v) => rotate(v, PITCH, YAW)) as [Vec3, Vec3, Vec3])
  .map((face) => ({ points: face.map(point).join(" "), center: centroid(face) }))
  .filter(({ center }) => center[2] > 0.1)
  .sort((a, b) => a.center[2] - b.center[2]);

const rings = orbits.map((orbit) => {
  const at = (angle: number) => {
    const flat: Vec3 = [Math.cos(angle) * orbit.radius, Math.sin(angle) * orbit.radius, 0];
    // Thứ tự Euler XYZ của Three.js: xoay quanh Y trước rồi mới tới X.
    return rotate(rotate(flat, orbit.tilt[0], orbit.tilt[1]), PITCH, YAW);
  };
  const samples = Array.from({ length: 73 }, (_, i) => at((i / 72) * Math.PI * 2));
  const path = (front: boolean) =>
    samples
      .slice(1)
      .map((v, i) => [samples[i]!, v] as const)
      .filter(([a, b]) => a[2] + b[2] > 0 === front)
      .map(([a, b]) => `M${point(a)}L${point(b)}`)
      .join("");
  const [sx, sy] = at(orbit.phase);
  return { ...orbit, back: path(false), front: path(true), x: (sx * SCALE).toFixed(1), y: (-sy * SCALE).toFixed(1) };
});

/** Vị trí vệ tinh trên hình tĩnh, từ 0 đến 1. */
export const staticSatellites = Object.fromEntries(
  rings.map((ring) => [ring.id, { x: 0.5 + Number(ring.x) / 400, y: 0.5 + Number(ring.y) / 400 }]),
) as Record<OrbitId, { x: number; y: number }>;

export function CoreFallback({ className }: { className?: string }) {
  return (
    <svg viewBox="-200 -200 400 400" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="core-glow">
          <stop offset="0" stopColor="#8b5cf6" stopOpacity="0.75" />
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="core-edge" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      {rings.map((ring) => (
        <path key={ring.id} d={ring.back} stroke="#3a4468" strokeWidth="2" fill="none" />
      ))}
      <circle r="130" fill="url(#core-glow)" />
      {plates.map((plate) => (
        <polygon
          key={plate.points}
          points={plate.points}
          fill="#1a2138"
          fillOpacity="0.92"
          stroke="url(#core-edge)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      ))}
      {rings.map((ring) => (
        <g key={ring.id}>
          <path d={ring.front} stroke="#56618a" strokeWidth="2.5" fill="none" />
          <circle cx={ring.x} cy={ring.y} r="7" fill={ring.color} />
        </g>
      ))}
    </svg>
  );
}
