/** Hình học thuần (không phụ thuộc Three.js), dùng chung cho mô hình 3D và hình tĩnh SVG. */
export type Vec3 = readonly [number, number, number];
export type Triangle = readonly [Vec3, Vec3, Vec3];

const T = (1 + Math.sqrt(5)) / 2;

const VERTICES: Vec3[] = [
  [-1, T, 0], [1, T, 0], [-1, -T, 0], [1, -T, 0],
  [0, -1, T], [0, 1, T], [0, -1, -T], [0, 1, -T],
  [T, 0, -1], [T, 0, 1], [-T, 0, -1], [-T, 0, 1],
];

const FACES: [number, number, number][] = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
];

export const add = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const scale = (a: Vec3, s: number): Vec3 => [a[0] * s, a[1] * s, a[2] * s];
export const lerp = (a: Vec3, b: Vec3, t: number): Vec3 => add(scale(a, 1 - t), scale(b, t));

export function normalize(a: Vec3): Vec3 {
  return scale(a, 1 / Math.hypot(a[0], a[1], a[2]));
}

export function centroid([a, b, c]: Triangle): Vec3 {
  return scale(add(add(a, b), c), 1 / 3);
}

/** Thu nhỏ tam giác về tâm của nó, factor = 1 giữ nguyên. */
export function shrink(tri: Triangle, factor: number): Triangle {
  const c = centroid(tri);
  return [lerp(c, tri[0], factor), lerp(c, tri[1], factor), lerp(c, tri[2], factor)];
}

export function translate(tri: Triangle, offset: Vec3): Triangle {
  return [add(tri[0], offset), add(tri[1], offset), add(tri[2], offset)];
}

export function icosahedronFaces(radius: number): Triangle[] {
  const vertex = (index: number) => scale(normalize(VERTICES[index]!), radius);
  return FACES.map(([a, b, c]) => [vertex(a), vertex(b), vertex(c)]);
}
